import secrets
import os
from pathlib import Path

def generate_secret_key(length: int = 32) -> str:
    """Generate a cryptographically secure random secret key."""
    return secrets.token_urlsafe(length)

def save_to_env_file(secret_key: str):
    """Save the generated secret key to .env file."""
    env_path = Path(__file__).parent.parent / ".env"
    
    if env_path.exists():
        with open(env_path, "r") as f:
            content = f.read()
        
        # Replace or add SECRET_KEY
        if "SECRET_KEY=" in content:
            lines = content.split("\n")
            for i, line in enumerate(lines):
                if line.startswith("SECRET_KEY="):
                    lines[i] = f"SECRET_KEY={secret_key}"
            content = "\n".join(lines)
        else:
            content += f"\nSECRET_KEY={secret_key}"
        
        with open(env_path, "w") as f:
            f.write(content)
        print(f"Updated SECRET_KEY in {env_path}")
    else:
        # Create new .env file
        with open(env_path, "w") as f:
            f.write(f"SECRET_KEY={secret_key}\n")
        print(f"Created {env_path} with SECRET_KEY")

if __name__ == "__main__":
    print("Generating secure SECRET_KEY...")
    secret_key = generate_secret_key()
    print(f"Generated key (length: {len(secret_key)}): {secret_key}")
    
    save_choice = input("\nSave to .env file? (y/n): ").strip().lower()
    if save_choice == "y":
        save_to_env_file(secret_key)
        print("Done! SECRET_KEY has been saved to .env")
    else:
        print(f"Copy this key to your .env file:\nSECRET_KEY={secret_key}")
