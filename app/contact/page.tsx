export default function Contact() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Contact
      </h1>
      <p className="mt-4 text-neutral-600">
        Simple and professional. Have a project in mind? Get in touch.
      </p>
      <div className="mt-12 space-y-8">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Email</h2>
          <a
            href="mailto:hello@risedevelopment.com"
            className="mt-1 block text-neutral-900 hover:underline"
          >
            hello@risedevelopment.com
          </a>
          <p className="mt-2 text-sm text-neutral-500">
            Replace with your real email. I’ll add a contact form when it’s
            wired up.
          </p>
        </div>
        {/* Optional: "Book a call" CTA for later */}
        {/* <div>
          <h2 className="text-sm font-medium text-neutral-500">Book a call</h2>
          <p className="mt-1 text-neutral-600">…</p>
        </div> */}
      </div>
    </div>
  );
}
