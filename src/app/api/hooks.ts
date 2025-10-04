import { useQuery } from "@tanstack/react-query";
import { getExplorePagePrograms } from "./proxima";
import { convertTProgramsToDummyPrograms } from "@/utils/convertProgram";

// FETCHES THE PROGRAM NAMES DISPLAYED ON THE EXPLORE PAGE
export const useExplorePagePrograms = (filters?: TProgramFilters, limit?: number, offset?: number) => {
    return useQuery({
        queryKey: ['explore-page-programs', filters, offset],
        queryFn:  async () => convertTProgramsToDummyPrograms(await getExplorePagePrograms(filters, limit, offset)),
    });
};