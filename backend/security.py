"""Password hashing helpers. Plaintext passwords are never stored."""

from pwdlib import PasswordHash
import hashlib
import secrets
import os

SESSION_SECONDS = 60 * 60 * 24 * 7
# Set COOKIE_SECURE=true when serving over HTTPS.
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"


def create_session_token() -> str:
    return secrets.token_urlsafe(32)


def hash_session_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()

password_hasher = PasswordHash.recommended()


def hash_password(password: str) -> str:
    return password_hasher.hash(password)

def verify_password(password:str, stored_hash:str) -> bool:
    return password_hasher.verify(password, stored_hash)
