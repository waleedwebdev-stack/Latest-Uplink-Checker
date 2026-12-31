import Link from "next/link";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";
import type { ReactNode } from "react";

const H2 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h2
    id={id}
    className="scroll-mt-24 mt-14 border-t border-slate-200 pt-10 text-2xl font-bold tracking-tight text-slate-900 first:mt-0 first:border-t-0 first:pt-0 sm:text-3xl"
  >
    {children}
  </h2>
);

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-7 text-base font-semibold text-slate-900">{children}</h3>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-3 text-base leading-relaxed text-slate-600">{children}</p>
);

const UL = ({ items }: { items: string[] }) => (
  <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-600 marker:text-blue-500">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="font-medium text-blue-600 underline-offset-4 hover:underline">
    {children}
  </a>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      <NavBar />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-white via-sky-50 to-blue-100 px-6 pb-14 pt-16 lg:px-12 lg:pb-20 lg:pt-24">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
              Legal
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Privacy <span className="text-blue-600">Policy</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Elexoft (“we”, “our” or “us”) values your privacy. This Privacy Policy explains how UpLink Checker
              collects, uses, stores and protects your information when you use our mobile app.
            </p>
            <p className="mt-6 text-sm text-slate-500">
              Effective as of: <span className="font-semibold text-slate-700">29 December 2026</span>
            </p>
          </div>
        </section>

        <section className="bg-white px-6 py-16 lg:px-12 lg:py-24">
          <article className="mx-auto max-w-3xl">
            <H2>Information We Collect</H2>
            <H3>Account Information</H3>
            <P>
              You can use the app as a guest. If you sign in, we receive your name, email address and profile picture,
              if they are shared with us. You can sign in with:
            </P>
            <UL items={["Google Sign-In", "Sign in with Apple"]} />

            <H3>Links Information</H3>
            <UL
              items={[
                "The names and addresses of the links you add",
                "Whether each link is up or down",
                "Response times and past problems",
              ]}
            />

            <H3>Device Information</H3>
            <P>
              We store a notification token and your phone type (Android or iPhone), so we can send alerts to your
              phone. We also store when you last used the app.
            </P>

            <H3>Advertising Information</H3>
            <P>
              The free version shows ads from Google AdMob. AdMob may collect your advertising ID, IP address,
              approximate location and how you interact with ads.
            </P>

            <H2>How We Use Your Information</H2>
            <UL
              items={[
                "Check the links you add",
                "Send you an alert when a link goes down, comes back or is slow",
                "Show uptime, response times and past problems",
                "Create and manage your account",
                "Manage your subscription",
                "Show ads in the free version",
                "Reply to support requests",
              ]}
            />

            <H2>Permissions We Request</H2>
            <H3>Notifications</H3>
            <P>Used to alert you about your links.</P>
            <H3>Internet Access</H3>
            <P>Required to check links, sign in and load your data.</P>
            <H3>Tracking (iPhone only)</H3>
            <P>Used to show ads that are more relevant to you. You can say no and still use the app.</P>

            <H2>Third-Party Services</H2>
            <H3>Supabase</H3>
            <P>Provides sign-in and stores your account and links securely.</P>
            <H3>Firebase Cloud Messaging</H3>
            <P>Delivers alerts to your phone.</P>
            <H3>Google AdMob</H3>
            <P>Shows ads in the free version. Premium has no ads.</P>
            <H3>RevenueCat</H3>
            <P>Manages Premium subscriptions. It receives your user ID and purchase details.</P>
            <H3>Google and Apple</H3>
            <P>Handle sign-in and payments. We never see your card details.</P>

            <H2>Data Storage</H2>
            <P>
              Your information is stored using Supabase cloud services. We take reasonable steps to protect it, but no
              online storage can be guaranteed to be completely secure.
            </P>

            <H2>Data Retention</H2>
            <P>
              Check history is deleted after 30 days. We keep your account and links until you delete them. Some
              records, such as purchases, may be kept longer where the law requires it.
            </P>

            <H2 id="delete-account">Delete Your Account</H2>
            <P>
              Open your account in the app and choose “Delete account”. This permanently deletes your account, links and
              check history. If you use the app as a guest, you can delete your links in the app.
            </P>
            <P>
              You can also email <A href="mailto:info@elexoft.com">info@elexoft.com</A> and ask us to delete your data.
            </P>
            <P>
              Deleting your account does not cancel a subscription. Please cancel it in Google Play or the App Store.
            </P>

            <H2>Your Rights</H2>
            <P>You may:</P>
            <UL
              items={[
                "Access your information",
                "Edit or delete your links",
                "Delete your account",
                "Turn off notifications in your phone settings",
                "Change your ad choices in your phone settings",
              ]}
            />

            <H2>Children’s Privacy</H2>
            <P>
              UpLink Checker is not directed at children under 13. We do not knowingly collect their information. If we
              learn that we have, we will delete it.
            </P>

            <H2 id="terms">Terms of Use (EULA)</H2>
            <P>By using UpLink Checker, you agree to these terms.</P>
            <UL
              items={[
                "Add only links you own or are allowed to monitor",
                "Do not use the app for anything illegal or harmful",
                "Alerts depend on networks and other services, so they can sometimes be late or missed",
              ]}
            />
            <H3>Premium Subscriptions</H3>
            <UL
              items={[
                "Premium is available monthly or yearly. The price is shown before you buy",
                "Payment is charged to your Google Play or Apple account",
                "The subscription renews automatically unless you cancel at least 24 hours before the current period ends",
                "You can cancel at any time in Google Play or the App Store, and you keep Premium until the end of the period you paid for",
                "Refunds are handled by Google or Apple",
              ]}
            />
            <H3>Apple Users</H3>
            <P>
              Apple’s standard{" "}
              <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
                Licensed Application End User License Agreement (EULA)
              </A>{" "}
              also applies.
            </P>

            <H2>Policy Changes</H2>
            <P>We may update this page from time to time. The date at the top shows the latest version.</P>

            <H2>Contact Information</H2>
            <P>
              Questions about your data? Email: <A href="mailto:info@elexoft.com">info@elexoft.com</A>
            </P>

            <div className="mt-14 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
              <p className="text-sm text-slate-600">
                Have a question about this policy? Visit our{" "}
                <Link href="/contact" className="font-medium text-blue-600 underline-offset-4 hover:underline">
                  contact page
                </Link>{" "}
                or email <A href="mailto:info@elexoft.com">info@elexoft.com</A>.
              </p>
            </div>
          </article>
        </section>
      </main>

      <SiteFooter homeHref="/" />
    </div>
  );
}
