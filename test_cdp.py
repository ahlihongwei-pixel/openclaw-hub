import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        try:
            print("Connecting to Chrome over CDP on port 9223...")
            browser = await p.chromium.connect_over_cdp('http://localhost:9223')
            print("Successfully connected over CDP!")
            contexts = browser.contexts
            print(f"Number of contexts: {len(contexts)}")
            for i, context in enumerate(contexts):
                pages = context.pages
                print(f"Context {i} has {len(pages)} pages:")
                for j, page in enumerate(pages):
                    try:
                        title = await page.title()
                        print(f"  Page {j}: Title='{title}', URL={page.url}")
                    except Exception as pe:
                        print(f"  Page {j} error: {pe}")
            await browser.close()
        except Exception as e:
            print("Error connecting over CDP:", e)

if __name__ == '__main__':
    asyncio.run(main())
