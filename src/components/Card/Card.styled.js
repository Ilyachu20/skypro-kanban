import styled, { keyframes } from "styled-components";

const appear = keyframes`
  from { height: 0; opacity: 0; }
  to { height: auto; opacity: 1; }
`;

const topicColors = {
  "Web Design": { background: "#FFE4C2", text: "#FF6D00" },
  Research: { background: "#B4FDD1", text: "#06B16E" },
  Copywriting: { background: "#E9D4FF", text: "#9A48F1" },
};

export const Item = styled.div`
  padding: 5px;
  animation: ${appear} 500ms linear;
`;

export const Card = styled.div`
  width: 220px;
  height: 130px;
  background-color: #ffffff;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  padding: 15px 13px 19px;
`;

export const Group = styled.div`
  width: 100%;
  height: 20px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Topic = styled.p`
  width: auto;
  height: 20px;
  padding: 5px 14px;
  border-radius: 18px;
  font-size: 10px;
  font-weight: 600;
  line-height: 10px;
  background-color: ${({ $topic }) => topicColors[$topic]?.background ?? "#94A6BE"};
  color: ${({ $topic }) => topicColors[$topic]?.text ?? "#FFFFFF"};
`;

export const Menu = styled.a`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2px;

  span {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: #94a6be;
  }
`;

export const Title = styled.h3`
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  color: #000000;
  margin-bottom: 10px;
`;

export const Content = styled.div`
  height: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
`;

export const Date = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;

  svg {
    width: 13px;
  }

  p {
    margin-left: 6px;
    font-size: 10px;
    line-height: 13px;
    color: #94a6be;
    letter-spacing: 0.2px;
  }
`;
