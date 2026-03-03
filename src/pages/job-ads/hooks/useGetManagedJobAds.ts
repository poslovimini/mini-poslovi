import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useQuery } from "@tanstack/react-query";
import {
  type ManagedJobAd,
  type ManagedJobAdFilters,
  type PaginatedResult,
} from "../types";

export function useGetManagedJobAds(
  userId: string,
  filters: ManagedJobAdFilters
) {
  const axios = useAxios();

  const {
    p: page,
    cat: categories,
    sts: statuses,
    q: search,
    ps: pageSize,
  } = filters;

  return useQuery({
    queryKey: [
      CACHE_KEYS.JOB_ADS,
      userId,
      page,
      pageSize,
      statuses,
      categories,
      search,
    ],
    queryFn: async (): Promise<PaginatedResult<ManagedJobAd>> => {
      const qs = new URLSearchParams();
      qs.set("page", String(page));
      qs.set("pageSize", String(pageSize));
      if (search) qs.set("search", search);
      categories?.forEach((c) => qs.append("categories", String(c)));
      statuses?.forEach((s) => qs.append("statuses", String(s)));

      const res = await axios.get<PaginatedResult<ManagedJobAd>>(
        `jobads?${qs.toString()}`
      );
      return res.data;
    },

    staleTime: 1000 * 60,
  });
}

// Mocked
// export function useGetManagedJobAds(
//   userId: string,
//   filters: ManagedJobAdFilters
// ) {
//   const {
//     p: page,
//     cat: categories,
//     sts: statuses,
//     q: search,
//     ps: pageSize,
//   } = filters;

//   return useQuery({
//     queryKey: [
//       CACHE_KEYS.JOB_ADS,
//       userId,
//       page,
//       pageSize,
//       statuses,
//       categories,
//       search,
//     ],
//     queryFn: async (): Promise<PaginatedResult<ManagedJobAd>> => {
//       const totalItems = 64;

//       const mockNames = [
//         "Marko Petrović",
//         "Ana Marić",
//         "Dario Selimović",
//         "Lana Kovač",
//         "Stefan Jovanović",
//         "Ivana Babić",
//       ];

//       const mockTitles = [
//         "Krečenje i gletovanje prostorija",
//         "Molerske usluge - brzo i povoljno",
//         "Generalno čišćenje stana",
//         "Uređivanje vrta i travnjaka",
//         "Servis i popravka računara",
//         "Postavljanje laminata",
//         "Izrada web stranice",
//       ];

//       const mockLocations = [
//         "Sarajevo",
//         "Banja Luka",
//         "Mostar",
//         "Zenica",
//         "Tuzla",
//       ];

//       const mockDescriptions = [
//         "Profesionalna i brza usluga. Dugogodišnje iskustvo.",
//         "Garancija na kvalitet rada i dogovor po potrebi.",
//         "Dostupan odmah, mogućnost dolaska vikendom.",
//       ];

//       const mockCategories = [1, 2, 3, 4, 5];

//       const allItems: ManagedJobAd[] = Array.from({ length: totalItems }).map(
//         (_, i) => {
//           const idx = i % mockTitles.length;

//           const price =
//             Math.random() < 0.5
//               ? undefined
//               : 20 + Math.floor(Math.random() * 200);

//           const location =
//             mockLocations[Math.floor(Math.random() * mockLocations.length)];

//           const categoryId =
//             mockCategories[Math.floor(Math.random() * mockCategories.length)];

//           const statusOptions = [
//             JobAdStatus.Available,
//             JobAdStatus.Reserved,
//             JobAdStatus.Completed,
//           ];

//           return {
//             adId: crypto.randomUUID(),
//             userId: userId,
//             userDisplayName: mockNames[idx],
//             title: `${mockTitles[idx]} #${i + 1}`,
//             description:
//               i % 4 === 0
//                 ? undefined
//                 : mockDescriptions[i % mockDescriptions.length],
//             price,
//             location,
//             address: `${location}, Ulica br. ${10 + i}`,
//             contactPhone: `06${Math.floor(100000 + Math.random() * 900000)}`,
//             categoryId,
//             status: statusOptions[i % statusOptions.length],
//             highlighted: Math.random() < 0.15,
//             priceType:
//               Math.random() < 0.5
//                 ? JobAdPriceType.Fixed
//                 : JobAdPriceType.PerHour,
//             createdAt: new Date(
//               Date.now() - i * 1000 * 60 * 60 * 12
//             ).toISOString(),
//           };
//         }
//       );

//       // Apply filters
//       let filtered = allItems;

//       if (search && search.trim()) {
//         const q = search.trim().toLowerCase();
//         filtered = filtered.filter(
//           (it) =>
//             it.title.toLowerCase().includes(q) ||
//             (it.description || "").toLowerCase().includes(q)
//         );
//       }

//       if (statuses && statuses.length > 0) {
//         filtered = filtered.filter((it) => statuses.includes(it.status));
//       }

//       if (categories && categories.length > 0) {
//         filtered = filtered.filter((it) => categories.includes(it.categoryId));
//       }

//       const total = filtered.length;
//       const start = (page - 1) * pageSize;
//       const items = filtered.slice(start, start + pageSize);

//       await delay(600);
//       return { items, total, page, pageSize };
//     },

//     staleTime: 1000 * 60,
//   });
// }
