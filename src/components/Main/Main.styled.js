import styled from "styled-components";

export const Main = styled.main`
  width: 100%;
  background-color: #EAEEF6;
`;

export const Loading = styled.p`
  min-height: calc(100vh - 70px);
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 500;
  color: #565EEF;
`;

export const Block = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;

  @media (max-width: 1200px) {
    padding: 40px 0 64px;
  }
`;

export const Content = styled.div`
  width: 100%;
  display: flex;

  @media (max-width: 1200px) {
    display: block;
  }
`;
