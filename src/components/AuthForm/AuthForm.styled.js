import styled from "styled-components";
import { Button } from "../Button/Button.styled";

export const Form = styled.form`
  display: grid;
  gap: 10px;
  min-width: 0;
  input {
    width: 100%;
    min-width: 0;
    height: 36px;
    padding: 8px 10px;
    border: 1px solid #94a6be66;
    border-radius: 8px;
    font-size: 14px;
    outline-color: #565eef;
  }
  [role="alert"] {
    color: #b52e35;
  }
`;
export const Submit = styled(Button)`
  margin-top: 10px;
  border: none;
  height: 36px;
  &:disabled {
    opacity: 0.6;
  }
`;
export const Demo = styled.button`
  background: transparent;
  border: none;
  color: #464ed4;
  font-size: 14px;
  padding: 5px;
  &:hover {
    text-decoration: underline;
  }
`;
