import baseUrl from "@/shared/api";
import type IBoardResponse from "@/app/model";

const getBoards = async (): Promise<IBoardResponse[]> => {
  return await baseUrl
    .get<{ chats: IBoardResponse[] }>("/api/board/get_boards")
    .then((res) => res.data.chats);
};
export default getBoards;
