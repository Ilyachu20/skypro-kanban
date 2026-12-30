import styled from "styled-components";

export const Calendar = styled.div`
  flex-shrink: 0;
  .calendar__month {
    text-transform: capitalize;
  }
  button {
    border: none;
    background: none;
    color: #7187a4;
    width: 22px;
    font-size: 20px;
  }
  .calendar__p {
    line-height: 1.5;
  }
`;
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  justify-items: center;
  align-items: center;
  gap: 4px;
  color: #7187a4;
  font-size: 11px;
  margin: 10px 0;
  && button {
    font-size: inherit;
    aspect-ratio: 1;
    border-radius: 50%;
    width: 100%;
  }
  button:disabled {
    cursor: default;
  }
  button:enabled:hover {
    background: #eaeef6;
  }
  && button[aria-pressed="true"] {
    background: #94a6be;
    color: white;
  }
  @media (max-width: 660px) {
    font-size: 14px;
  }
`;
