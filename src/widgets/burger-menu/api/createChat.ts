import baseUrl from "@/shared/api";

const createChat = async (boardTitle: string) => {
  return await baseUrl.post("/api/board/add_board", {
    title: boardTitle,
  });
};
export default createChat;
