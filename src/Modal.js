/**
 * Modal: overlay + panel, Esc to close, click
 outside to close. 2016: no portal in React 15.3,
 so we render inline and rely on z-index.
 (Portals landed with React 16, we switched in 2017.)
 */
import React from "react";
import classNames from "classnames";

export default class Modal extends React.Component {
  static defaultProps = {
    open: false,
    onClose: function () {},
    title: "",
  };

  _onKey(e) {
    if (e.key === "Escape") this.props.onClose();
  }

  _onOverlay(e) {
    if (e.target === e.currentTarget) this.props.onClose();
  }

  componentDidMount() {
    if (this.props.open)
      document.addEventListener("keydown", this._onKey.bind(this));
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this._onKey.bind(this));
  }

  render() {
    var p = this.props;
    if (!p.open) return null;
    return (
      <div
        className="fs-modal-overlay"
        onClick={this._onOverlay.bind(this)}
        role="dialog"
        aria-modal="true"
      >
        <div className="fs-modal">
          <div className="fs-modal__head">
            <h2 className="fs-modal__title">{p.title}</h2>
            <button
              className="fs-modal__close"
              onClick={p.onClose}
              aria-label="close"
            >
              ×
            </button>
          </div>
          <div className="fs-modal__body">{p.children}</div>
        </div>
      </div>
    );
  }
}
