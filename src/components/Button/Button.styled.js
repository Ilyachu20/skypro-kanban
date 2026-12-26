import styled from "styled-components";

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  border-radius: 4px;
  background-color: #565eef;
  color: #fff;
  font: 500 14px/21px Arial, sans-serif;

  &:hover {
    background-color: #33399b;
    color: #fff;
  }
`;

export const OutlineButton = styled(Button)`
  background: transparent;
  border: 1px solid #565eef;
  color: #565eef;
`;
