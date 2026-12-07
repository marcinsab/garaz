import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";

export function TopBar() {
  return (
    <div className="k-top">
      <div className="k-wrap k-top__in">
        <span className="k-live">
          <i />
          Czynne 24&nbsp;h / 7&nbsp;dni
        </span>
        <span className="k-top__addr">
          <Icon name="pin" className="k-ic k-ic--s" />
          {site.street},&nbsp;{site.city}
        </span>
        <a href={site.telHref}>Awaria? Dzwoń:&nbsp;{site.phone}</a>
      </div>
    </div>
  );
}
