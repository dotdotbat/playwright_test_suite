import { test, expect } from '@playwright/test';
import { queryWalletTokenBalance, smallAmountWithThisManyDecimals } from '../../lib/BC-API/get-balance';
import { memoizedBlockchainWithCurrencies } from '../../lib/memo/blockchains_and_currencies';

type TransactionFailureReason =
    | 'not_enough_gas'
    | 'incorrect_signage'
    | 'not_enough_balance'
    | 'unknown_response'
    | 'out_of_time'
    | 'invalid_request';

type TransactionAmountOption =
    | 'balance'
    | 'zero'
    | 'minimal'
    | 'too_much';


test.describe(`the reason field`, () => {
    type walletSetup = {
        sourceWalletAddress: string,
        privateKey: string,
        targetWalletAddress: string,
    }

    type blockchainISO = 'TON' | "BTC" | "SOL" | "TRON" | "POL" | "BSC" | "ETH";

    type BlockchainWalletSetups = {
        [K in blockchainISO]?: walletSetup; // `?` makes each key optional
    };


    const blockchainWalletSetups: BlockchainWalletSetups = {
        'ETH': {
            sourceWalletAddress: "0x3D6071B26CBeB34C2157C69F3CB7860530ecA132",
            privateKey: "0x78efbe0cb4f38640a9cb09df4b4e709ec267c4d975d52addba53344c7311df67",
            targetWalletAddress: "0x92aACCA87FFa8b601ED72918f7455d069B95fDAe",
        },
        'POL': {
            sourceWalletAddress: "0xb0ec2E40BDD48898232AC0062d79DcfA5318991a",
            privateKey: "0x23abc7970cb85346280a544a1fc7695c292b1d19aabf20fab8d8fb6cf6a1d1a7",
            targetWalletAddress: "0x92aACCA87FFa8b601ED72918f7455d069B95fDAe",
        },
        'BSC': {
            sourceWalletAddress: "0x92574A9541B68C1A26DEF936bc7B3645FA5fc0D2",
            privateKey: "0x51d174eb6e14322084eec8579ca17748943f195e7af1011737d019d0062f8eb9",
            targetWalletAddress: "0x92aACCA87FFa8b601ED72918f7455d069B95fDAe",
        },
        'TRON': {
            sourceWalletAddress: "TAMYZ97pc3DeQeTz8rghEdnd7kdJ4dPdmh",
            privateKey: "d36fe90f2760eec2fb71b6c20f1a4c10b049fcb1c0672ab1d57bc42dc5d9f5ba",
            targetWalletAddress: "THJftczy8ZXy9Lei5BrXB3UDX7eRZ9N983",
        },
        'SOL': {
            sourceWalletAddress: "EtCcuReea7hgZUUop7jNZGDiSLcUJwVa48bboUbNqv2c",
            privateKey: "7b6ad1161739119794db7ed138e98434e4f7979b4562a9a0a9492279f8d3089dce45b0617777066d4f6603b8daa804933a2cc27463a0a98b458a94fa2e95b7a1",
            targetWalletAddress: "jDrqb6NLstX4kwY97Gk4Va8tGj4i5Z3BubBSyVeYMRf",
        },
        'TON': {
            sourceWalletAddress: "UQA8n-12y7pwBwvBZgmBtF_6lTconyuqu0SvDt2TXHq4Ps4-",
            privateKey: "5d09f7979572496957b38851e959781d790d507067cf87cce549cca017b41fcf9f6340c1511697159275e317aa7f56b4980d6cfdb304f8c11741b74443a074ab",
            targetWalletAddress: "UQCSAQ02qtB7t4JRZpLwZM5N_DlQiBhioQAyZh9bpzcL5iwp",
        },
    }


    type TestCase = {
        expectedReason: TransactionFailureReason,
        amountOption?: TransactionAmountOption,
        privateKeyModification?: boolean,
    };

    const testCases: TestCase[] = [
        {
            expectedReason: 'incorrect_signage',
            privateKeyModification: true,
        },
        {
            expectedReason: 'not_enough_balance',
            amountOption: 'too_much',
            privateKeyModification: true,
        },
        {
            expectedReason: "not_enough_gas",
            amountOption: 'balance',
            privateKeyModification: true,
        }
    ]






    testCases.forEach(({
        expectedReason,
        privateKeyModification = false,
        amountOption = 'minimal',
    }) => {
        test.describe(`${expectedReason} reason is correctly returned`, () => {

            for (const [_, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
                if (blockchain.isTestnet) {
                    continue;
                }


                test(`for ${blockchain.iso} native`, async ({ page, request }) => {

                    test.slow()

                    test.skip(
                        ((blockchain.iso == 'TRON' || blockchain.iso == "TRON-NILE") && expectedReason == 'not_enough_gas'),
                        "The not_enough_gas scenario for TRON and Nile should be tested by hand as it requires a spent bandwith - which we do not have a clean programmatic way of checking"
                    )
                    const walletSetup = blockchainWalletSetups[blockchain.iso as blockchainISO]
                    if (!walletSetup) {
                        throw new Error(`${blockchain.iso} is not supported`);
                    }
                    const { sourceWalletAddress, privateKey, targetWalletAddress } = walletSetup;

                    let amount: string;
                    switch (amountOption) {
                        case "minimal":
                            amount = smallAmountWithThisManyDecimals(blockchain.native_currency.decimals)
                            break;
                        case 'zero':
                            amount = "0"; break;
                        case 'too_much':
                            amount = '10987654321';
                            break;
                        case "balance":
                            const response = await queryWalletTokenBalance(request, blockchain, sourceWalletAddress, blockchain.native_currency);
                            expect(response.success).toBe(true)
                            amount = String(response.balance);
                            break;
                        default:
                            throw new Error(`unexpected amount option ${amountOption}`);
                    }
                    let report = ""

                    let pk = privateKey
                    if (privateKeyModification) {
                        const lastChar = pk[pk.length - 1];
                        const newLastChar = (lastChar != '0') ? '0' : '1';
                        pk = pk.slice(0, -1) + newLastChar;
                    }
                    let payload = {
                        "from": sourceWalletAddress,
                        "to": targetWalletAddress,
                        "privateKey": pk,
                        "amount": amount,
                        "network": blockchain.bcApiLiteral
                    }
                    const bcAPItransactionCreationResponse = await request.post(
                        "https://devmainzapada.deltaplan.pro/transactions",
                        {
                            data: payload
                        }
                    );
                    payload.privateKey = "***"
                    report += "sent:\n" + JSON.stringify(payload) + "\n"
                    if (!bcAPItransactionCreationResponse.ok()) {
                        report += "recieved:\n" +
                            await bcAPItransactionCreationResponse.text()
                    }
                    expect(bcAPItransactionCreationResponse.ok(), report).toBe(true);
                    const transactionCreationResponse = await bcAPItransactionCreationResponse.json();
                    const bc_id = transactionCreationResponse.id;
                    report += "BC API ID: " + bc_id + "\n";
                    console.log(bc_id)
                    const maxTimeoutInSeconds = 5
                    let transaction;
                    for (let i = 0; i < maxTimeoutInSeconds; i++) {
                        await page.waitForTimeout(i * i * 1000);
                        const BCAPIgetByIDresponse = await request.get(
                            "https://devmainzapada.deltaplan.pro/transactions/" + bc_id,
                        )

                        const getByIDresponse = await BCAPIgetByIDresponse.json()
                        console.log(getByIDresponse.status)
                        if (
                            getByIDresponse.status.toLowerCase() != "pending_queue" &&
                            getByIDresponse.status.toLowerCase() != "pending_confirmation" &&
                            getByIDresponse.status.toLowerCase() != "created"
                        ) {
                            transaction = getByIDresponse;
                            break;
                        }

                    }
                    report += "transaction details:\n" + JSON.stringify(transaction) + "\n"
                    expect(transaction.status, { message: report }).toBe("FAILED")
                    expect(transaction.reason, report).toBe(expectedReason)
                });
            }
        });
    })
});