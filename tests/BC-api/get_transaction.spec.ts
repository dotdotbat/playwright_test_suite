import test, { expect } from "@playwright/test";
import * as allure from "allure-js-commons";

test.fail(`gets Etherium ETH transaction by hash`, async ({ request }) => {
  allure.issue("https://app.asana.com/1/1204389167704364/task/1211026042026812/comment/1211033861850197?focus=true", "transactions get by hash возвращает время сейчас в полях Created At и Updated At.")
  let report = "";
  const payload = {
    hash: "0x3aa3f56ebe9793c645223d3f875de1f2909a851ecf98d3c135107bbf009d4c4c",
    network: "ethereum",
  };
  report += `payload sent: ${JSON.stringify(payload)}\n`;

  const response = await request.post(
    "https://devzapada.deltaplan.pro/transactions/get-by-hash",
    { data: payload }
  );

  const responseBody = await response.json();
  report += `response received: ${JSON.stringify(responseBody)}\n`;
  expect(response.ok(), { message: report }).toBe(true);

  // One-by-one field checks
  const expected = {
    id: "0x3aa3f56ebe9793c645223d3f875de1f2909a851ecf98d3c135107bbf009d4c4c",
    hash: "0x3aa3f56ebe9793c645223d3f875de1f2909a851ecf98d3c135107bbf009d4c4c",
    from: "0x92aACCA87FFa8b601ED72918f7455d069B95fDAe",
    to: "0x3D6071B26CBeB34C2157C69F3CB7860530ecA132",
    amount: "0.0003",
    network: "ethereum",
    token: null,
    status: "CONFIRMED",
    createdAt: "2025-08-20T07:00:04.115Z",
    updatedAt: "2025-08-20T07:00:04.115Z",
    data: "0x",
    chainId: 1,
    gasUsed: "0.000047385828672",
    code: 2000,
    message: "Operation successful",
  } as const;

  const addToReport = (label: string, actual: unknown, expectedValue: unknown) => {
    report += `${label}: expected ${JSON.stringify(expectedValue)}, actual ${JSON.stringify(actual)}\n`;
  };

  const checkEqual = (label: string, actual: unknown, expectedValue: unknown) => {
    if (actual!=expectedValue) {
        addToReport(label, actual, expectedValue);
    }
    expect.soft(actual, { message: report }).toEqual(expectedValue);
  };

  checkEqual("id", responseBody.id, expected.id);
  checkEqual("hash", responseBody.hash, expected.hash);
  checkEqual("from", responseBody.from, expected.from);
  checkEqual("to", responseBody.to, expected.to);
  checkEqual("amount", responseBody.amount, expected.amount);
  checkEqual("network", responseBody.network, expected.network);
  checkEqual("token", responseBody.token, expected.token);
  checkEqual("status", responseBody.status, expected.status);
  checkEqual("createdAt", responseBody.createdAt, expected.createdAt);
  checkEqual("updatedAt", responseBody.updatedAt, expected.updatedAt);
  checkEqual("data", responseBody.data, expected.data);
  checkEqual("chainId", responseBody.chainId, expected.chainId);
  checkEqual("gasUsed", responseBody.gasUsed, expected.gasUsed);
  checkEqual("code", responseBody.code, expected.code);
  checkEqual("message", responseBody.message, expected.message);

  // Optional: basic shape/type sanity checks
  expect.soft(typeof responseBody, { message: report }).toBe("object");
  expect.soft(typeof responseBody.hash, { message: report }).toBe("string");
  expect.soft(typeof responseBody.from, { message: report }).toBe("string");
  expect.soft(typeof responseBody.to, { message: report }).toBe("string");
  expect.soft(typeof responseBody.amount, { message: report }).toBe("string");
  expect.soft(typeof responseBody.network, { message: report }).toBe("string");
  expect.soft(
    new Date(responseBody.createdAt).toString(),
    { message: report }
  ).not.toBe("Invalid Date");
  expect.soft(
    new Date(responseBody.updatedAt).toString(),
    { message: report }
  ).not.toBe("Invalid Date");
});
