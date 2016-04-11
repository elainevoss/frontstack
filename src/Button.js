/**
 * Button: the workhorse. 2016, React 15.3.
 * Variants: primary | secondary | danger,
 * sizes: sm | md.
 */
import React from "react";
import classNames from "classnames";

export default class Button extends React.Component {
  static defaultProps = {
    variant: "primary",
    size: "md",
    disabled: false,
    type: "button",
  };

  render() {
    var p = this.props;
    return (
      <button
        type={p.type}
        disabled={p.disabled}
        onClick={p.onClick}
        className={classNames(
          "fs-btn",
          "fs-btn--" + p.variant,
          "fs-btn--" + p.size,
          p.className
        )}
      >
        {p.children}
      </button>
    );
  }
}
