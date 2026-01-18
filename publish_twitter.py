import tweepy
import os

# Paths
CRED_FILE = "/Users/mcao/MyCode/socialmedia/docs/x.md"
IMAGE_PATH = "/Users/mcao/MyCode/socialmedia/internet_access_top10.png"

def parse_credentials(filepath):
    """Parses the loose key-value pairs from the file."""
    creds = {}
    with open(filepath, 'r') as f:
        lines = f.readlines()
        current_key = None
        for line in lines:
            line = line.strip()
            if not line:
                continue
            if ":" in line:
                parts = line.split(":", 1)
                key = parts[0].strip().lower()
                value = parts[1].strip()
                if value:
                     creds[key] = value
                else:
                    current_key = key
            elif current_key:
                creds[current_key] = line
                current_key = None
    return creds

def main():
    creds = parse_credentials(CRED_FILE)
    
    # Extract keys (handle variations in naming)
    client_id = creds.get("client secret id")
    client_secret = creds.get("client secret")
    consumer_key = creds.get("consumer key")
    consumer_secret = creds.get("consumer secret")
    
    # 1. Authorize (OAuth 1.0a PIN Flow)
    # This is more reliable for CLI scripts as it handles media upload (v1.1) and posting (v2) seamlessly.
    
    print("\n--- Twitter Authorization (OAuth 1.0a) ---")
    auth = tweepy.OAuth1UserHandler(consumer_key, consumer_secret, callback="oob")
    print("\nPlease visit this URL to authorize the app:")
    print(auth.get_authorization_url())
    
    pin = input("Enter the PIN provided by Twitter: ").strip()
    access_token, access_token_secret = auth.get_access_token(pin)
    
    # Initialize API v1.1 (for media upload) and Client v2 (for posting)
    api = tweepy.API(auth)
    client = tweepy.Client(
        consumer_key=consumer_key,
        consumer_secret=consumer_secret,
        access_token=access_token,
        access_token_secret=access_token_secret
    )
    
    # Upload Media
    print("Uploading image...")
    media = api.media_upload(IMAGE_PATH)
    media_id = media.media_id
    
    # Post Tweet
    print("Posting tweet...")
    text = "Here are the top 10 countries with the lowest internet access in 2024. 🌍📊 #DataVisualization #InternetStats"
    response = client.create_tweet(text=text, media_ids=[media_id])
    
    print(f"Tweet posted successfully! ID: {response.data['id']}")


if __name__ == "__main__":
    main()
