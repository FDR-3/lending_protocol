import * as anchor from "@anchor-lang/core"
import idl from "../target/idl/m4a_lending_protocol.json";

const programId = new anchor.web3.PublicKey(idl.address);


export function getLendingProtocolPDA()
{
  const [lendingProtocolCEOPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingProtocol")
    ],
    programId
  )
  return lendingProtocolCEOPDA
}

export function getLendingStatsPDA()
{
  const [lendingStatsPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingStats")
    ],
    programId
  )
  return lendingStatsPDA
}

export function getLendingUserStatsPDA()
{
  const [lendingUserStatsPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingUserStats")
    ],
    programId
  )
  return lendingUserStatsPDA
}

export function getTokenReserveStatsPDA()
{
  const [tokenReserveStatsPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("tokenReserveStats")
    ],
    programId
  )
  return tokenReserveStatsPDA
}

export function getSubMarketStatsPDA()
{
  const [subMarketPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("subMarketStats")
    ],
    programId
  )
  return subMarketPDA
}

export function getLendingProtocolCEOPDA()
{
  const [lendingProtocolCEOPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingProtocolCEO")
    ],
    programId
  )
  return lendingProtocolCEOPDA
}

export function getSolvencyTreasurerPDA()
{
  const [solvencyTreasurerPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("solvencyTreasurer")
    ],
    programId
  )
  return solvencyTreasurerPDA
}

export function getLiquidationTreasurerPDA()
{
  const [liquidationTreasurerPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("liquidationTreasurer")
    ],
    programId
  )
  return liquidationTreasurerPDA
}

export function getOraclePriceValidatorPDA()
{
  const [oraclePriceValidatorPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("oraclePriceValidator")
    ],
    programId
  )
  return oraclePriceValidatorPDA
}

export function getPriceAccountPDA(lendingUserAddress: anchor.web3.PublicKey)
{
  const [oraclePriceAccountPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("oraclePriceData"),
      lendingUserAddress.toBuffer()
    ],
    programId
  )
  return oraclePriceAccountPDA
}

export function getTokenReservePDA(tokenMintAddress: anchor.web3.PublicKey)
{
  const [tokenReservePDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("tokenReserve"),
      tokenMintAddress.toBuffer()

    ],
    programId
  )
  return tokenReservePDA
}

export function getSubMarketPDA(tokenId: number, subMarketOwner: anchor.web3.PublicKey, subMarketIndex: number)
{
  const [subMarketPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("subMarket"),
      new anchor.BN(tokenId).toBuffer('le', 1),
      subMarketOwner.toBuffer(),
      new anchor.BN(subMarketIndex).toBuffer('le', 2)
    ],
    programId
  )
  return subMarketPDA
}

export function getLendingUserAccountPDA(lendingUserAddress: anchor.web3.PublicKey, lendingUserAccountIndex: number)
{
  const [lendingUserTabAccountPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingUserAccount"),
      lendingUserAddress.toBuffer(),
      new anchor.BN(lendingUserAccountIndex).toBuffer('le', 1),
    ],
    programId
  )
  return lendingUserTabAccountPDA
}

export function getLendingUserTabAccountPDA(tokenId: number,
  subMarketOwner: anchor.web3.PublicKey,
  subMarketIndex: number,
  lendingUserAddress: anchor.web3.PublicKey,
  lendingUserAccountIndex: number)
{
  const [lendingUserTabAccountPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("lendingUserTabAccount"),
      new anchor.BN(tokenId).toBuffer('le', 1),
      subMarketOwner.toBuffer(),
      new anchor.BN(subMarketIndex).toBuffer('le', 2),
      lendingUserAddress.toBuffer(),
      new anchor.BN(lendingUserAccountIndex).toBuffer('le', 1),
    ],
    programId
  )
  return lendingUserTabAccountPDA
}

export function getlendingUserMonthlyStatementAccountPDA(statementMonth: number,
  statementYear: number,
  tokenId: number,
  subMarketOwnerAddress: anchor.web3.PublicKey,
  subMarketIndex: number,
  lendingUserAddress: anchor.web3.PublicKey,
  lendingUserAccountIndex: number)
{
  const [lendingUserMonthlyStatementAccountPDA] = anchor.web3.PublicKey.findProgramAddressSync
  (
    [
      new TextEncoder().encode("userMonthlyStatementAccount"),//lendingUserMonthlyStatementAccount was too long, can only be 32 characters, lol
      new anchor.BN(statementMonth).toBuffer('le', 1),
      new anchor.BN(statementYear).toBuffer('le', 2),
      new anchor.BN(tokenId).toBuffer('le', 1),
      subMarketOwnerAddress.toBuffer(),
      new anchor.BN(subMarketIndex).toBuffer('le', 2),
      lendingUserAddress.toBuffer(),
      new anchor.BN(lendingUserAccountIndex).toBuffer('le', 1),
    ],
    programId
  )
  return lendingUserMonthlyStatementAccountPDA
}