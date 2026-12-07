import styled from "styled-components";

export const Button = styled.button`
  border: ${(props) => (props.theme === "primary" ? "none" : "1px solid #fff")};
  background: ${(props) =>
    props.theme === "primary"
      ? "linear-gradient(180deg, #fe7e5d 0%, #ff6378 100%)"
      : "transparent"};
  font-size: 16px;
  color: #fff;
  padding: 16px 32px;
  width: fit-content;
  cursor: pointer;
  border-radius: 30px;

  opacity: ${(props) => (props.theme === "primary" ? "1" : "0.8")};

  &:hover {
    opacity: ${(props) => (props.theme === "primary" ? "0.8" : "0.6")};
  }

  &:active {
    opacity: ${(props) => (props.theme === "primary" ? "0.6" : "0.4")};
  }
`;
