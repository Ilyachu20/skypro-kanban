import styled from "styled-components";

export const Modal = styled.div`
  && {
    position: fixed;
    inset: 0;
    overflow: auto;
    min-width: 0;
  }
  & > div {
    height: auto;
  }
  .categories__themes {
    flex-wrap: wrap;
    row-gap: 6px;
  }
  .categories__theme {
    border: none;
    font-weight: 600;
    white-space: nowrap;
  }
  .pop-browse__ttl {
    overflow-wrap: anywhere;
    min-width: 0;
  }
  .status__theme {
    background: white;
  }
  .status__theme._gray {
    color: white;
    background: #94a6be;
  }
  .pop-new-card__content::after {
    content: "";
    display: block;
    clear: both;
  }
  .pop-new-card__wrap,
  .pop-browse__wrap {
    gap: 12px;
  }
  .form-new__area,
  .form-browse__area {
    line-height: 1.4;
  }
  button:focus-visible {
    outline: 2px solid #565eef;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  > * {
    padding: 0 12px;
  }
  > :last-child {
    margin-left: auto;
  }
  @media (max-width: 495px) {
    > * {
      width: 100%;
      height: 40px;
    }
  }
`;
