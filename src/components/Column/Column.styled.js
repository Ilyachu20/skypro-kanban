import styled from "styled-components";

export const Column = styled.div`
  width: 20%;
  margin: 0 auto;
  display: block;

  @media (max-width: 1200px) {
    width: 100%;
  }
`;

export const Title = styled.p`
  padding: 0 10px;
  margin: 15px 0;
  color: #94A6BE;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
`;

export const Cards = styled.div`
  width: 100%;
  display: block;
  position: relative;

  @media (max-width: 1200px) {
    display: flex;
    overflow-y: auto;
  }
`;
