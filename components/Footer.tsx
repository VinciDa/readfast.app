import BrandLogo from "@/components/BrandLogo";
import TrackedNavLink from "@/components/TrackedNavLink";
import StoreTextLink from "@/components/StoreTextLink";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <BrandLogo size="sm" wordmarkClassName="text-sm" />
            <span className="text-xs text-muted">
              © {new Date().getFullYear()} Bitart Private Limited
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2 text-xs text-muted">
            <TrackedNavLink
              href="/rsvp"
              target="rsvp"
              source="footer"
              className="hover:text-foreground transition-colors"
            >
              Try RSVP
            </TrackedNavLink>
            <TrackedNavLink
              href="/reading-speed-test"
              target="speed_test"
              source="footer"
              className="hover:text-foreground transition-colors"
            >
              Speed Test
            </TrackedNavLink>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <StoreTextLink
              store="ios"
              placement="footer_link"
              className="hover:text-foreground transition-colors"
            >
              App Store
            </StoreTextLink>
            <StoreTextLink
              store="android"
              placement="footer_link"
              className="hover:text-foreground transition-colors"
            >
              Google Play
            </StoreTextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
