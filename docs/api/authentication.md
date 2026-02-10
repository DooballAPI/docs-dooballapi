# Authentication

DooballAPI uses Bearer Token authentication. You must include your API Key in the `Authorization` header of every request.

## Header Format

```http
Authorization: Bearer <YOUR_API_KEY>
```

## Example

```bash
curl -H "Authorization: Bearer abc123xyz..." https://your-domain.com/dooballapi/api/live.php
```

## Errors

- **401 Unauthorized**: If the `Authorization` header is missing.
- **403 Forbidden**: If the API Key is invalid, expired, or inactive.
