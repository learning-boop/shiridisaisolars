import Button, { PhoneIcon, WhatsAppIcon } from '../components/ui/Button'
import { company, subsidy } from '../data/site'
import { callHref, whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/** Closing call to action before the enquiry form. */
export default function CtaBand() {
  return (
    <section className="relative bg-white py-[clamp(3rem,6vw,5rem)]" aria-label="Book a free site survey">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-sun-300 via-sun-400 to-amber px-[clamp(1.75rem,5vw,4.5rem)] py-[clamp(2.5rem,6vw,4.5rem)]" data-reveal>
          <Decor set="cta" />
          <img src="/brand/logo-mark.webp" alt="" className="pointer-events-none absolute -right-10 -bottom-16 w-[22rem] opacity-15 max-md:w-60" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-bold tracking-wide text-solar-950/70 uppercase">Free site survey · Subsidy paperwork handled</p>
              <h2 className="mt-3 text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.03] font-extrabold tracking-tight text-solar-950">
                Ready to cut your power bill? Claim up to {subsidy.max} today.
              </h2>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Button href={whatsappLink('Hi, I would like to book a free site survey.')} variant="solar" icon={<WhatsAppIcon className="size-4" />}>
                Book free site survey
              </Button>
              <Button href={callHref} variant="outline" className="!border-solar-950/20 !bg-white/60" icon={<PhoneIcon className="size-4" />}>
                {company.phones[0].label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
