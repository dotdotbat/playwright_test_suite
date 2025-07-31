import { APIRequest, APIRequestContext, request } from '@playwright/test';

async function removeHeader(
  originalRequest: APIRequestContext,
  headerToRemove: string
): Promise<APIRequestContext> {
  // Retrieve original storage state
  const storageState = await originalRequest.storageState();

  // Create a new context without the specified header
  const newContext = await request.newContext({
    storageState, // Reuse cookies and local storage
    extraHTTPHeaders: filterHeaders(originalRequest, headerToRemove),
  });

  return newContext;
}

function filterHeaders(
  originalRequest: APIRequestContext,
  headerToRemove: string
): Record<string, string> {
  // This function assumes access to original headers if known.
  // If headers are not directly accessible from APIRequestContext,
  // you'd need to pass them separately when calling removeHeader.

  // Stubbed header map for demonstration purposes
  const originalHeaders = {
    'x-api-key': 'your-key-here',
    'content-type': 'application/json',
    'authorization': 'Bearer your-token',
  };

  // Remove the target header
  const filteredHeaders: Record<string, string> = {};
  for (const [key, value] of Object.entries(originalHeaders)) {
    if (key.toLowerCase() !== headerToRemove.toLowerCase()) {
      filteredHeaders[key] = value;
    }
  }

  return filteredHeaders;
}
