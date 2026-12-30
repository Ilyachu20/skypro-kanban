import styled from "styled-components";

export const Screen = styled.main`
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: auto;
  padding: 16px;
  background: #eaeef6;
  z-index: 10;
`;

export const Panel = styled.section`
  width: min(100%, 368px);
  padding: 50px clamp(20px, 7vw, 60px);
  display: grid;
  gap: 20px;
  text-align: center;
  background: white;
  border: 1px solid #d4dbe5;
  border-radius: 10px;
  box-shadow: 0 4px 67px -12px #0002;

  h1 {
    font-size: 20px;
    line-height: 30px;
  }
  p {
    color: #64758c;
    font-size: 14px;
    line-height: 21px;
  }
  p a {
    color: inherit;
    text-decoration: underline;
  }
`;
