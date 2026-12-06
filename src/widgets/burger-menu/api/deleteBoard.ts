import axios from "axios";

const deleteBoard = async (boardId: number): Promise<void> => {
  return await axios.delete(`/api/board/delete_board/${boardId}`);
};
export default deleteBoard;
