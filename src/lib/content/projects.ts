// src/lib/content/projects.ts
// Every case study on the site, as plain data.
//
// WHY data in a TypeScript file and not Markdown files or a CMS:
// - Three projects don't justify a CMS (SOP 04: no server, no cost).
// - Markdown would need a parser package and loses type checking.
// - Here, TypeScript checks every project has the same shape. Forget a
//   field and `npm run check` fails before anything ships.
// Adding a project = adding one object to the array below. No page changes.
//
// WHERE IT CAN BREAK:
// - `slug` becomes the URL (/work/<slug>). Two projects with the same slug
//   would collide; changing a slug breaks any link already shared.
// - Copy rules: no em or en dashes, no hype words. Check before saving.

/** One block of a case study: a heading, then paragraphs and/or a list. */
export type Section = {
  heading: string;
  paragraphs?: string[];
  /** List items. `lead` is the bold start of the item, `text` the rest. */
  items?: { lead?: string; text: string }[];
};

/** Which live demo a case study shows. */
export type DemoKind = 'order-status' | 'image-resize' | 'tee-deal';

/** The line icon beside a project's name (drawn in Icon.svelte). */
export type ProjectIcon = 'bag' | 'house' | 'shirt';

export type Project = {
  slug: string;
  name: string;
  /** One sentence: what it is and what makes it worth reading. */
  oneLine: string;
  /** Short status for the work list, for example "Live" or "In progress". */
  status: string;
  /** When it was built, shown in mono, for example "Jun 2026". */
  period: string;
  /** The live site, if there is one people can open. */
  url?: string;
  stack: string[];
  sections: Section[];
  demo?: DemoKind;
  icon: ProjectIcon;
  /**
   * Screenshots of the real site, in static/shots: <slug>-desktop.webp
   * (788 x 492) and <slug>-phone.webp (300 x 560). WHY fixed sizes: the
   * img tags carry these width and height values, so the page reserves the
   * right space before the picture arrives and nothing jumps.
   */
  shotAlt: string;
};

export const projects: Project[] = [
  {
    slug: 'annybest',
    name: 'AnnyBest Varieties',
    oneLine:
      'An online store for a Lagos kitchenware and bags business, built so that a payment can never be counted twice and a shopper can never set their own price.',
    status: 'In progress',
    period: 'Dec 2026',
    stack: ['Next.js 16', 'Cloudflare Workers', 'D1', 'R2', 'Drizzle', 'Zod', 'Vitest', 'Paystack', 'Resend'],
    demo: 'order-status',
    icon: 'bag',
    shotAlt: 'The AnnyBest Varieties shop home page',
    sections: [
      {
        heading: 'Status',
        paragraphs: [
          "Built 1 to 12 December 2026 and deployed on Cloudflare. Waiting on the shop's own domain and live payment keys."
        ]
      },
      {
        heading: 'The business problem',
        paragraphs: [
          'The owner sold through Instagram and WhatsApp, typing out prices and confirming payments by hand. She sells to regular shoppers and to resellers who buy in bulk at lower prices.',
          "Delivery cost depends on her rider in Lagos or a park driver for other states, so it can't be known at checkout."
        ]
      },
      {
        heading: 'What I built',
        items: [
          { text: 'A shop with categories, search, product pages with sizes and a cart that lives in the browser.' },
          {
            text: "Guest checkout. Customers pay the goods total on Paystack's own page, so card details never touch the site. The delivery fee is quoted on WhatsApp afterwards and recorded in the admin."
          },
          {
            text: 'Bulk pricing: up to four price tiers per size (for example 1+, 3+, 10+ pieces), chosen on the server from the quantity.'
          },
          {
            text: "An admin for one person: products, sizes, stock, photos, categories, orders, refunds and status emails. It installs on her phone's home screen like an app."
          },
          { text: 'Two scheduled jobs on Cloudflare cron: a daily cleanup of unpaid orders and a weekly backup.' }
        ]
      },
      {
        heading: 'Stack and why',
        items: [
          {
            lead: 'Next.js 16 on Cloudflare Workers',
            text: 'through the OpenNext adapter. The owner pays nothing monthly, so everything had to fit Cloudflare\'s free plan.'
          },
          { lead: 'Cloudflare D1 (SQLite) through Drizzle ORM,', text: 'with one SQL migration per schema change. 15 tables.' },
          { lead: 'Cloudflare R2', text: 'for product photos.' },
          { lead: 'Zod on every input,', text: 'Vitest for tests, Resend for email, Paystack for payments.' },
          {
            lead: 'My own admin login',
            text: 'instead of a hosted auth service: PBKDF2 password hashing through Web Crypto, sessions stored as hashes in D1, lockout after repeated failures.'
          }
        ]
      },
      {
        heading: 'Decisions and trade-offs',
        items: [
          {
            lead: 'Money is stored in kobo as whole numbers.',
            text: 'No decimals anywhere, so no rounding errors on a total.'
          },
          {
            lead: "The browser's price is only ever a preview.",
            text: 'The product page shows a live total as you tap plus and minus, but checkout prices the cart again from the database and refuses the order if the total differs from what the shopper saw.'
          },
          {
            lead: 'Stock is taken at payment, not at checkout.',
            text: "An unpaid order holds nothing, so abandoned checkouts can't lock up stock. The cost: two people can pay for the last item. The second order is flagged for the owner to refund instead of being silently dropped."
          },
          {
            lead: "One function changes an order's status.",
            text: 'Paystack confirms a payment twice, once when the shopper returns and once by webhook. Both end in the same function, which writes the status change, the stock change and the history row as one conditional database batch. Whichever arrives first wins. The other changes nothing.'
          },
          {
            lead: "Shop pages are cached at Cloudflare's edge for 60 seconds.",
            text: 'A cached visit costs about 1 ms of server time instead of about 80 ms, which keeps the store on the free plan. Checkout, the cart and order pages are never cached.'
          }
        ]
      },
      {
        heading: 'What broke and how I fixed it',
        items: [
          {
            text: "My refund webhook handler was written for the payload I expected, not the one Paystack actually sends. One example: refund webhooks carry the amount as a string (\"10000\"), not a number. I rewrote the matching to accept what Paystack really sends, and the refunded total now always comes from Paystack's own list of refunds, never from the webhook itself."
          },
          {
            text: 'I ran six rounds of security review against the code before launch, each in a fresh session told to break it. One finding: an order flagged for a wrong payment amount could still be moved forward and shipped. Now an order can only go ahead with a payment of exactly its total.'
          }
        ]
      },
      {
        heading: 'Numbers',
        items: [
          {
            text: 'About 500 automated test cases, running on an in-memory SQLite database with a fake Paystack that signs webhooks the same way the real one does.'
          },
          { text: '49 commits in 12 days.' }
        ]
      }
    ]
  },
  {
    slug: 'one-height-plus',
    name: 'One Height Plus Homes',
    oneLine:
      'A property listings site for a Lagos real estate agency, with an admin the agency runs and a pipeline that narrates walkthrough videos automatically.',
    status: 'Live',
    period: 'Jun 2026',
    url: 'https://oneheightplushomes.com',
    stack: ['SvelteKit 2', 'Svelte 5', 'Supabase', 'Resend', 'Make.com', 'OpenAI', 'Node.js', 'ffmpeg', 'Cloudflare R2'],
    demo: 'image-resize',
    icon: 'house',
    shotAlt: 'The One Height Plus Homes site with its property listings',
    sections: [
      {
        heading: 'Status',
        paragraphs: ['Live at oneheightplushomes.com since 25 June 2026, with about 110 listings.']
      },
      {
        heading: 'The business problem',
        paragraphs: [
          'The agency needed a site where people could search properties, enquire and reach them on WhatsApp, and where staff could add listings without calling a developer.',
          'They also wanted narrated videos for social media without hiring a voice artist for every listing.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          {
            lead: 'Public site:',
            text: 'home page with featured properties, search, a full listings page and a page per property with gallery, details and enquiry form.'
          },
          { lead: 'Admin:', text: 'login, add and edit properties, mark them live or featured, upload photos.' },
          {
            lead: 'Enquiries',
            text: 'are saved to the database first, then emailed to the agency. If the email fails, the enquiry is still saved.'
          },
          {
            lead: 'Voiceover pipeline:',
            text: "staff upload a walkthrough video and the property details. An AI writes a script sized to the video's length and turns it into speech, and my video worker merges the voice onto the video. The finished video appears in the admin to download."
          }
        ]
      },
      {
        heading: 'Stack and why',
        items: [
          {
            lead: 'SvelteKit 2 with Svelte 5.',
            text: "I started in Next.js 16 with Turbopack, but cold compiles were slow and font loading kept hanging the dev server. The sections were fine; the development loop wasn't. I rebuilt in SvelteKit, which gave me a fast, reliable dev loop, and finished in about 8 to 10 days of build time. Fonts are self-hosted so nothing waits on an outside request."
          },
          { lead: 'Supabase', text: 'for the Postgres database, login and photo storage.' },
          { lead: 'Resend', text: 'for enquiry emails. Vercel for hosting, Cloudflare for DNS.' },
          {
            lead: 'Pipeline:',
            text: "Make.com runs the steps, OpenAI writes the script and the voice, a Node and Express worker with ffmpeg merges audio and video, Cloudflare R2 stores the finished videos, and Supabase tracks each job's status."
          }
        ]
      },
      {
        heading: 'What broke and how I fixed it',
        items: [
          {
            lead: 'The admin was only half locked.',
            text: "I first protected the admin through the layout's load function. That hides admin pages, but form submissions and API endpoints under /admin don't run that load, so they were reachable without a login. I moved the check into the server hook, which runs on every request under /admin."
          },
          {
            lead: 'Photos were too heavy.',
            text: 'Staff uploaded full-size phone photos and pages loaded slowly. New uploads are now resized in the browser before upload (1600 px wide, 80% JPEG). A one-time script with Sharp reprocessed the 154 photos already stored.'
          },
          {
            lead: 'Sections stayed invisible on phones.',
            text: "The scroll animation waited until a set share of a section was on screen. On a phone, a section taller than the screen never reached that share, so it never appeared. It now reveals as soon as any part is visible, with a 1.5 second safety timer so content can't get stuck hidden."
          },
          {
            lead: 'Silent videos crashed the render.',
            text: "The worker tried to mix in the original video's audio, and videos with no audio track made ffmpeg fail. The audio is now built only from the voiceover and optional music, so it never depends on the original video's sound."
          }
        ]
      }
    ]
  },
  {
    slug: 'solaha',
    name: 'Solaha Classic Wears',
    oneLine:
      'A fashion brand\'s site, built twice: first as one hand-written page, then rebuilt with a product admin so the owner stops sending me every change.',
    status: 'Live',
    period: 'Mar 2026',
    url: 'https://solahaclassicwears.com',
    stack: ['Next.js 16', 'Supabase', 'TanStack Query', 'HTML', 'CSS', 'JavaScript'],
    demo: 'tee-deal',
    icon: 'shirt',
    shotAlt: 'The Solaha Classic Wears home page',
    sections: [
      {
        heading: 'Status',
        paragraphs: [
          'Live at solahaclassicwears.com. Version 1 went live in March 2026. Version 2 replaced it on the same domain in July 2026.'
        ]
      },
      {
        heading: 'Version 1: plain HTML, CSS and JavaScript',
        paragraphs: [
          'One page, no framework, deployed on Vercel with the domain on Cloudflare. I set up Google Analytics, Search Console with a sitemap, and a business email on Zoho.',
          'Every product change meant the owner messaging me.'
        ]
      },
      {
        heading: 'Version 2: Next.js and Supabase',
        items: [
          {
            text: 'Products split into three sections from one field on each product: new arrivals, always in stock (filterable by category) and a general store for anything else.'
          },
          { text: 'A product page per item with an image gallery.' },
          { text: 'An admin with login, a products table, show and hide switches and a photo uploader.' },
          { text: 'The tee deal: 1 for ₦16,000, 5 for ₦70,000, 10 for ₦130,000.' }
        ]
      },
      {
        heading: 'Decisions and trade-offs',
        items: [
          {
            lead: 'No product cards.',
            text: 'The usual grid of boxed cards looked generic for a fashion label. Products show as an image with a caption line, more like a lookbook.'
          },
          {
            lead: 'Uploads are checked twice.',
            text: 'Photos are resized in the browser first. The upload route then checks for a signed-in user, allows only JPG, PNG and WebP up to 6 MB, and names the file itself so nothing the user typed ends up in the storage path. Database rules only let the admin account write.'
          },
          { lead: 'The login check runs in middleware,', text: 'before any dashboard page renders.' }
        ]
      }
    ]
  }
];

/** Look a project up by its URL slug. Returns undefined for an unknown slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
