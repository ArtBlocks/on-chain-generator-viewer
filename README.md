# Art Blocks On-Chain Generator Viewer

This repository contains a viewer application for the Art Blocks On-Chain Generator.

You can interact with the application here:

- On chain (Ethereum, via ABX FS): [https://1-2380ecc56b74eccb52f6aeac7590024c9e7fe8fe-1.abxfs.app/](https://1-2380ecc56b74eccb52f6aeac7590024c9e7fe8fe-1.abxfs.app/)
- Hosted: [https://artblocks.io/onchain/generator](https://artblocks.io/onchain/generator)
- Decentralized: [https://ipfs.io/ipns/onchain-generator.artblocks.io](https://ipfs.io/ipns/onchain-generator.artblocks.io)

You may also run the application locally by following [the instructions below](#local-development)

## Overview

The Art Blocks On-Chain Generator is a unique smart contract that assembles various on-chain resources, including project scripts, dependency scripts, and token data into a cohesive template. All of these components are stored on-chain. The generator leverages Scripty.sol to efficiently orchestrate the integration of these resources, producing the executable code needed to render an Art Blocks NFT in a web browser.

This viewer application retrieves the data URI of the NFT from a single contract call and injects it as the source of an iframe to display the token.

No dependencies on off-chain Art Blocks APIs are required to view the NFTs. The viewer application is designed to be self-contained and can be run locally.

## Local Development

Before running the application, you may optionally create a `.env.local` file in the root directory of the project based on `.env.example`. This file allows you to specify the network and RPC endpoint to use when fetching NFT data. If you do not create a `.env.local` file, the application will default to using mainnet and a public viem RPC endpoint.

To run the application, use the following commands:

```
npm install
npm run dev
```

To fill out a form and view a supported Art Blocks artwork, navigate to `http://localhost:5173/on-chain-generator-viewer/`.

To view an Art Blocks artwork directly, navigate to `http://localhost:5173/on-chain-generator-viewer/<contract-address>/<token-id>`, replacing <contract-address> and <token-id> with the address of the NFT contract and the ID of the token you want to view. The application will fetch the html for the NFT and display it within an iframe on a new tab.

## Hosting

The application is stored on Ethereum with ABX FS, and is also hosted on centralized servers and on the decentralized IPFS network.

### On Ethereum, with ABX FS

The viewer is stored on Ethereum with [ABX FS](https://fs.abx.io), as project 1 of the Art Blocks org. Every file is read from the chain. The abxfs.app gateway only delivers the files, and anyone can [run their own gateway](https://docs.fs.abx.io/docs/using-abxfs/run-a-gateway).

- Live: [https://1-2380ecc56b74eccb52f6aeac7590024c9e7fe8fe-1.abxfs.app/](https://1-2380ecc56b74eccb52f6aeac7590024c9e7fe8fe-1.abxfs.app/)
- Project page: [https://fs.abx.io/projects/1/0x2380ecc56b74eccb52f6aeac7590024c9e7fe8fe/1](https://fs.abx.io/projects/1/0x2380ecc56b74eccb52f6aeac7590024c9e7fe8fe/1)
- Org `0x2380ecc56b74eccb52f6aeac7590024c9e7fe8fe`, project `1`
- Version 1: root `0x9eb1126e77d10d2fc41b5aaabbd6239c78dab85e27b91ff27f0c8c21f4c83000`

The deployed site is a production build of this repository, made with `VITE_JSON_RPC_PROVIDER_URL` set to the same endpoint as the hosted site. To check a build against the version on chain:

```
npm run build
npx -p @artblocks/abxfs-cli abxfs diff dist --chain ethereum --org 0x2380ecc56b74eccb52f6aeac7590024c9e7fe8fe --project-id 1 --codec gzip
```

The project's owner publishes a new version with `abxfs update dist`, using the same `--chain`, `--org`, `--project-id` and `--codec` options.

### Pin the On-Chain Generator

Help support decentralized access to the Art Blocks on-chain generator by pinning it to IPFS.

IPFS detail:

- CID: `bafybeicodqh762wabjalew7ysiprzsb5cpbqdxtkbtffpgj25ep2bkfluu`
- DNSLink: `onchain-generator.artblocks.io`

#### What is Pinning?

Pinning ensures the generator interface remains accessible through the IPFS network. The more people who pin the content, the more resilient and decentralized the network becomes.

#### Pin Using Local IPFS Node

If you're running your own IPFS node you can pin via CID or DNSLink

Pin via CID:

```
ipfs pin add bafybeicodqh762wabjalew7ysiprzsb5cpbqdxtkbtffpgj25ep2bkfluu
```

or

Pin via DNSLink:

```
ipfs pin add /ipns/onchain-generator.artblocks.io
```

#### Other Pinning Services

You can also use other IPFS pinning services like:

- Pinata
- Infura
- Web3.storage
- Filebase
