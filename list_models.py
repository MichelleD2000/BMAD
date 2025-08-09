from openai import OpenAI
import os

client = OpenAI(api_key=os.getenv("OPENAI_API_BASE", "https://openrouter.ai/api/v1"))

resp = client.models.list()
print([m.id for m in resp.data])
