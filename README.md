# AddAuto Technology

A Next.js App Router homepage for AddAuto Technology Pvt. Ltd. The application lives in `src/` and uses TypeScript, Tailwind CSS, shadcn-style primitives, and Lucide icons.

## Run locally

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint`, `npm run typecheck`, and `npm run build` to verify the application.

## Configure a deployment

Copy `.env.example` to `.env.local` or configure the equivalent server-only environment variables on the host.

- Set `SITE_URL` to the public HTTPS origin before building. This enables the homepage canonical and Open Graph image URL.
- Set `CONTACT_WEBHOOK_URL` to an HTTPS enquiry processor that accepts JSON with `name`, `email`, `organization`, `interest`, `message`, and `receivedAt`. A 2xx response acknowledges submission. Set `CONTACT_WEBHOOK_TOKEN` if the processor accepts a bearer token.
- For single-server storage, set `CONTACT_LOG_PATH` to an absolute file path on a private persistent volume. The site appends one JSON object per line. Arrange delivery and retention for the queue before going live. Local development uses `.next/enquiries.jsonl` when neither a webhook nor a queue path is configured.
- Set `CONTACT_CLIENT_IP_HEADER` only when the trusted reverse proxy overwrites that header. The API applies honeypot checks, request validation, a body size limit, and per-process rate limiting. Apply a shared rate limit at the ingress when running multiple instances.
- Replace the public privacy and terms placeholders with company-approved copy before launch.

Homepage navigation and editorial copy live in `src/data/home.ts`. The featured product and research lists are empty until verified data is supplied. They accept real listing links, optional pricing and availability, and optional project status. Current hardware categories and research examples remain clearly labeled previews.

## Editorial imagery

The WebP assets in `public/images/` were made with the built-in image generator and illustrate the capabilities. The primary prompts asked for an oblique view of development boards and sensors on a dark green engineering mat, an electronics prototyping bench with an oscilloscope and test probes, two Indian engineering collaborators using a multimeter to test a board, and six individual studio studies of hardware categories on matte beige. The six studies were cropped from the generated contact sheet.

The homepage hero uses `public/images/hardware-in-reach-transparent.png`. The built-in image generator was prompted to preserve the full-color gripper, PCB, reaching hand, and centered panoramic composition while making the gray backdrop and drafting marks fully transparent. Tailwind utilities live in JSX and palette tokens in `src/app/globals.css`. Space Grotesk, Neuton, DM Sans, and IBM Plex Mono are loaded through `next/font/google` in `src/config/fonts.ts` and served locally after the build.

The redesign followed [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop).
