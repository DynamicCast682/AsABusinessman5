import asyncio
from functools import lru_cache


# Encoding a message in UTF-8
message = "Hello, World!"
message_encoded = message.encode('utf-8')
print("Encoded in UTF-8:", message_encoded)

# Using base64 encoding
import base64
base64_encoded = base64.b64encode(message_encoded)
base64.b64
print("Encoded in Base64:", base64_encoded)

# class Test:
#
#
#   @lru_cache(None)
#   async def func(self):
#     print('yes')
#     return 55
#
# async def main():
#   d = Test()
#   print(asyncio.get_event_loop().run_until_complete(d.func()))
#   print(asyncio.get_event_loop().run_until_complete(d.func()))
# asyncio.run(main())
