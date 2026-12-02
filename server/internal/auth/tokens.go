// JWT + refresh tokens (stdlib only — no JWT dependency).
//
// Access tokens are minimal HS256 JWTs: header {"alg":"HS256","typ":"JWT"},
// claims sub (user id), username, iss=soma, aud=soma-web, iat, exp (15
// minutes, §9 #3). Refresh tokens are 32 random bytes, base64url-encoded;
// only their SHA-256 hash is ever stored (refresh_tokens.token_hash), they
// are single-use, and they rotate on every refresh (§9 #3).
package auth

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"time"
)

const (
	tokenIssuer   = "soma"
	tokenAudience = "soma-web"
)

type accessClaims struct {
	Subject  string `json:"sub"`
	Username string `json:"username"`
	Issuer   string `json:"iss"`
	Audience string `json:"aud"`
	IssuedAt int64  `json:"iat"`
	Expires  int64  `json:"exp"`
}

func b64url(data []byte) string {
	return base64.RawURLEncoding.EncodeToString(data)
}

func signHS256(secret, signingInput string) string {
	mac := hmac.New(sha256.New, []byte(secret))
	_, _ = mac.Write([]byte(signingInput))
	return b64url(mac.Sum(nil))
}

// IssueAccessToken signs a 15-minute access token for a user.
func IssueAccessToken(secret, userID, username string) (string, error) {
	if secret == "" {
		return "", errors.New("JWT_SECRET is not set")
	}
	now := time.Now()
	header, err := json.Marshal(map[string]string{"alg": "HS256", "typ": "JWT"})
	if err != nil {
		return "", err
	}
	claims, err := json.Marshal(accessClaims{
		Subject:  userID,
		Username: username,
		Issuer:   tokenIssuer,
		Audience: tokenAudience,
		IssuedAt: now.Unix(),
		Expires:  now.Add(AccessTokenTTLMinutes * time.Minute).Unix(),
	})
	if err != nil {
		return "", err
	}
	input := b64url(header) + "." + b64url(claims)
	return input + "." + signHS256(secret, input), nil
}

// VerifyAccessToken checks signature, issuer, audience and expiry, and
// returns the user id and username from the claims.
func VerifyAccessToken(secret, token string) (userID, username string, err error) {
	if secret == "" {
		return "", "", errors.New("JWT_SECRET is not set")
	}
	parts := strings.Split(token, ".")
	if len(parts) != 3 {
		return "", "", errors.New("token is not a valid access token")
	}
	if !hmac.Equal([]byte(signHS256(secret, parts[0]+"."+parts[1])), []byte(parts[2])) {
		return "", "", errors.New("token signature is not valid")
	}
	raw, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return "", "", errors.New("token claims are not valid")
	}
	var claims accessClaims
	if err := json.Unmarshal(raw, &claims); err != nil {
		return "", "", errors.New("token claims are not valid")
	}
	if claims.Issuer != tokenIssuer || claims.Audience != tokenAudience {
		return "", "", errors.New("token was not issued for Soma")
	}
	if time.Now().Unix() >= claims.Expires {
		return "", "", errors.New("token has expired")
	}
	if claims.Subject == "" {
		return "", "", errors.New("token has no user")
	}
	return claims.Subject, claims.Username, nil
}

// NewRefreshToken returns a fresh refresh token and its SHA-256 hash. The
// plain token goes to the student once, in the sign-in response; only the
// hash is stored.
func NewRefreshToken() (plain, hash string, err error) {
	raw := make([]byte, 32)
	if _, err := rand.Read(raw); err != nil {
		return "", "", fmt.Errorf("generating refresh token: %w", err)
	}
	plain = b64url(raw)
	return plain, HashRefreshToken(plain), nil
}

// HashRefreshToken hashes a refresh token the way it is stored.
func HashRefreshToken(plain string) string {
	sum := sha256.Sum256([]byte(plain))
	return hex.EncodeToString(sum[:])
}
