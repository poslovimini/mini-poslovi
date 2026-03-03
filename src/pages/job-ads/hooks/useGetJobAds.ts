import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  type InfiniteScrollResult,
  type JobAd,
  type JobAdFilters,
} from "../types";

export function useGetJobAds(filters: JobAdFilters) {
  const axios = useAxios();

  const {
    p: page,
    cat: categories,
    sts: statuses,
    q: search,
    l: locations,
    ps: pageSize,
    pr: priceRange,
    pt: priceTypes,
    sf: sortField,
    sd: sortDirection,
  } = filters;

  return useInfiniteQuery({
    queryKey: [
      CACHE_KEYS.JOB_ADS,
      page,
      pageSize,
      statuses,
      locations,
      categories,
      search,
      priceRange,
      priceTypes,
      sortField,
      sortDirection,
    ],
    queryFn: async ({ pageParam = 1 }) => {
      const qs = new URLSearchParams();
      qs.set("page", String(pageParam));
      qs.set("pageSize", String(pageSize));
      qs.set("sortField", sortField);
      qs.set("sortDirection", sortDirection);
      if (search) qs.set("search", search);
      if (priceRange) {
        qs.set("minPrice", String(priceRange[0]));
        qs.set("maxPrice", String(priceRange[1]));
      }
      categories?.forEach((x) => qs.append("categories", String(x)));
      statuses?.forEach((x) => qs.append("statuses", String(x)));
      priceTypes?.forEach((x) => qs.append("priceTypes", String(x)));
      locations?.forEach((x) => qs.append("locations", String(x)));

      const res = await axios.get<InfiniteScrollResult<JobAd>>(
        `jobads/all?${qs.toString()}`
      );
      return res.data;
    },

    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    initialPageParam: 1,
    staleTime: 1000 * 60,
  });
}
