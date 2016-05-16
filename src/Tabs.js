/**
 * Tabs: controlled (value + onChange) so the parent
 * owns routing. 2016.
 */
import React from "react";
import classNames from "classnames";

export class TabList extends React.Component {
  render() {
    return (
      <div className="fs-tabs" role="tablist">
        {this.props.tabs.map(function (t) {
          return (
            <button
              key={t.value}
              role="tab"
              aria-selected={t.value === this.props.value}
              className={classNames("fs-tab", {
                "fs-tab--active": t.value === this.props.value,
              })}
              onClick={function () {
                this.props.onChange(t.value);
              }.bind(this)}
            >
              {t.label}
            </button>
          );
        }.bind(this))}
      </div>
    );
  }
}

export class TabPanel extends React.Component {
  render() {
    if (this.props.value !== this.props.tab) return null;
    return (
      <div className="fs-tab-panel" role="tabpanel">
        {this.props.children}
      </div>
    );
  }
}
