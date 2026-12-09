import { sidebar, leads, statusLabels, activeLeadId } from "../data/demo";
import logoLight from "../assets/manzil-mark-light.svg";
import { ChatTab, HomeTab, PeopleTab, Bell } from "./Icons";
import "../styles/DashboardPreview.css";

function SidebarList({ items, view }) {
  return (
    <ul className="app__list">
      {items.map((item) => (
        <li key={item.id} className={item.id === view ? "is-live" : undefined}>
          <span>{item.label}</span>
          <b>{item.count}</b>
        </li>
      ))}
    </ul>
  );
}

/**
 * Concept dashboard with fictional sample data (no web dashboard ships yet; see PRODUCT.md).
 * `view` is a sidebar item id; `leadIds` are the leads that view lists. Ahmed is shown at the
 * end of the hero chat: active, "Viewing requested".
 */
export default function DashboardPreview({ view, title, leadIds }) {
  return (
    <div className="app">
      <div className="app__top" aria-hidden="true">
        <img src={logoLight} alt="" width="20" height="25" />
        <span className="app__tab is-on"><ChatTab /></span>
        <span className="app__tab"><HomeTab /></span>
        <span className="app__tab app__tab--line"><PeopleTab /></span>
        <span className="app__spacer" />
        <span className="app__bell"><Bell /></span>
        <span className="app__me">MD</span>
      </div>

      <div className="app__body">
        <aside className="app__side" aria-hidden="true">
          <p className="app__h">Inbox</p>
          <SidebarList items={sidebar.inbox} view={view} />
          <p className="app__label">Team</p>
          <SidebarList items={sidebar.team} view={view} />
        </aside>

        {/* keyed so each view fades in */}
        <div className="app__main" key={view}>
          <p className="app__h app__h--main">{title}</p>
          <ul className="leads__list">
            {leads.filter((lead) => leadIds.includes(lead.id)).map((lead) => {
              const isActive = lead.id === activeLeadId;
              const status = isActive ? "viewing" : lead.status;
              return (
                <li key={lead.id} className={`lead${isActive ? " is-active" : ""}`}>
                  <span className="lead__av" aria-hidden="true">{lead.initials}</span>
                  <span className="lead__body">
                    <strong>{lead.name}</strong>
                    <span>{lead.requirement}</span>
                  </span>
                  <em className={`chip chip--${status}`}>{statusLabels[status]}</em>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
