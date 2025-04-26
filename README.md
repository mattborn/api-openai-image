## Dev locally

```
npm i
env-cmd npx functions-framework --target=openai-image
```

## Deploy

```
gcloud functions deploy openai-image \
--allow-unauthenticated \
--runtime=nodejs20 \
--update-env-vars OPENAI_API_KEY=PASTE_KEY_HERE \
--trigger-http \
--no-gen2
```
