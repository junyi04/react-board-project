import { css } from "@emotion/react";

export const container = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 40px 200px;
  box-sizing: border-box;
  gap: 10px;

  & > input {
    border: 1px solid #dbdbdb;
    background-color: transparent;
    border-radius: 15px;
    padding: 15px 20px;
    box-sizing: border-box;
    font-size: 17px;
    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
    font-weight: 600;
    width: 100%;
    outline: none;
    color: #333;
  }

  & > textarea {
    width: 100%;
    min-height: 500px;
    padding: 15px 20px;
    border: 1px solid #dbdbdb;
    border-radius: 15px;
    box-sizing: border-box;
    outline: none;
    color: #333;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.7;
    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
    resize: none;
  }
`;

export const btnBox = css`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;

  & > button {
    background-color: #0d6efd;
		padding: 12px 25px;
		border: none;
		border-radius: 8px;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		color: white;
		transition: all 0.2s ease;
	}

  & > button:hover {
    opacity: 0.9s;
  }
`;
