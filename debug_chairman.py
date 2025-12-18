import asyncio
import os
import sys

# Ensure backend package can be imported
sys.path.append(os.getcwd())

from backend.config import CHAIRMAN_MODEL, ZENMUX_API_KEY
from backend.zenmux import query_model

async def test_chairman():
    with open("debug_log.txt", "w") as f:
        f.write(f"Testing connectivity to Chairman Model: {CHAIRMAN_MODEL}\n")
        if not ZENMUX_API_KEY:
            f.write("ERROR: ZENMUX_API_KEY is not set or empty.\n")
            return

        api_key_str = str(ZENMUX_API_KEY)
        if len(api_key_str) > 8:
            f.write(f"API Key present: {api_key_str[:4]}...{api_key_str[-4:]}\n")
        else:
            f.write("API Key present (too short to mask)\n")

        messages = [
            {"role": "user", "content": "Hello, form a connection."}
        ]

        f.write("Sending request...\n")
        response = await query_model(CHAIRMAN_MODEL, messages)
        
        if response:
            f.write("Success! Response received:\n")
            f.write(str(response))
        else:
            f.write("Failed to get response.\n")

if __name__ == "__main__":
    asyncio.run(test_chairman())
