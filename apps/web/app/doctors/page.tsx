import { redirect } from "next/navigation";
import Pagination from "@/components/shared/Pagination";

// Temporary page size for testing with our three doctors
const PAGE_SIZE = 1;

// Doctor data structure
type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
};

// API response structure
type DoctorsResponse = {
  data: {
    doctors: Doctor[];

    pagination: {
      page: number;
      total: number;
      totalPages: number;
      hasNextPage: boolean;
    };
  };
};

// Browser URL parameters
type DoctorsPageProps = {
  searchParams: Promise<{
    specialty?: string | string[];
    page?: string | string[];
  }>;
};

export default async function DoctorsPage({
  searchParams,
}: DoctorsPageProps) {

  // 1. Read URL parameters
  const { specialty, page } = await searchParams;

  // 2. Normalize specialty
  const selectedSpecialty =
    typeof specialty === "string"
      ? specialty.trim()
      : "";

  // 3. Validate page number
  const pageNumber =
    typeof page === "string" ? Number(page) : 1;

  const requestedPage =
    Number.isSafeInteger(pageNumber) && pageNumber > 0
      ? pageNumber
      : 1;

  // 4. Prepare applied filters
  const filters = new URLSearchParams();

  if (selectedSpecialty) {
    filters.set("specialty", selectedSpecialty);
  }

  // 5. Generate browser navigation URLs
  function buildPageUrl(page: number): string {
    const params = new URLSearchParams(filters);

    params.set("page", String(page));

    return `/doctors?${params.toString()}`;
  }

  // 6. Construct backend API URL
  const apiUrl = new URL(
    "http://localhost:4000/api/v1/doctors"
  );

  apiUrl.search = filters.toString();

  apiUrl.searchParams.set(
    "page",
    String(requestedPage)
  );

  apiUrl.searchParams.set(
    "limit",
    String(PAGE_SIZE)
  );

  // 7. Fetch doctors from Express
  const response = await fetch(apiUrl, {
    cache: "no-store",
  });

  // 8. Handle unsuccessful API responses
  if (!response.ok) {
    throw new Error(
      `Doctors API returned ${response.status}`
    );
  }

  // 9. Extract response data
  const result: DoctorsResponse = await response.json();

  const { doctors, pagination } = result.data;

  const {
    page: currentPage,
    totalPages,
    hasNextPage,
  } = pagination;

  // 10. Redirect an out-of-range page to the last page
  if (totalPages > 0 && requestedPage > totalPages) {
    redirect(buildPageUrl(totalPages));
  }

  // 11. Generate previous and next destinations
  const previousHref =
    currentPage > 1
      ? buildPageUrl(currentPage - 1)
      : null;

  const nextHref =
    hasNextPage
      ? buildPageUrl(currentPage + 1)
      : null;

  // 12. Render the interface
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 p-6">

      <h1 className="text-2xl font-semibold">
        Doctor directory
      </h1>

      {/* Specialty filter */}
      <form
        action="/doctors"
        method="get"
        className="flex flex-wrap items-center gap-3"
      >
        <label htmlFor="specialty">
          Specialty
        </label>

        <select
          id="specialty"
          name="specialty"
          defaultValue={selectedSpecialty}
          className="rounded-md border px-3 py-2"
        >
          <option value="">
            All specialties
          </option>

          <option value="Cardiology">
            Cardiology
          </option>

          <option value="Dermatology">
            Dermatology
          </option>
        </select>

        <button
          type="submit"
          className="rounded-md bg-teal-800 px-4 py-2 text-white"
        >
          Apply filter
        </button>
      </form>

      {/* Total matching records */}
      <p>Matching doctors: {pagination.total}</p>

      {/* Doctor list */}
      {doctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        <ul className="space-y-3">
          {doctors.map((doctor) => (
            <li key={doctor.id}>
              Dr. {doctor.firstName} {doctor.lastName}
              {" — "}
              {doctor.specialty}
            </li>
          ))}
        </ul>
      )}

      {/* Reusable pagination component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        previousHref={previousHref}
        nextHref={nextHref}
      />

    </main>
  );
}