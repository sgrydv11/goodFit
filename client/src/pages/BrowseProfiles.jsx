import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useProfileStore from "../store/profileStore.js";
import useInterestStore from "../store/interestStore.js";
import FiltersBar from "../components/FiltersBar.jsx";
import ProfileCard from "../components/ProfileCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import toast from "react-hot-toast";

const BrowseProfiles = () => {
  const { profiles, pagination, filters, setFilters, loadProfiles, listLoading } =
    useProfileStore();
  const { sendInterest } = useInterestStore();
  const [page, setPage] = useState(1);

  const applyFilters = async () => {
    await loadProfiles(page);
  };

  useEffect(() => {
    applyFilters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSendInterest = async (toUserId) => {
    try {
      await sendInterest(toUserId);
      toast.success("Interest sent");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to send interest");
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <>
      <Helmet>
        <title>Browse Profiles - ShreeMatch</title>
      </Helmet>
      <div className="space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Browse Profiles</h1>
        <FiltersBar filters={filters} onChange={setFilters} onApply={applyFilters} />
        {listLoading ? (
          <Loader />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {profiles.map((p) => (
                <ProfileCard key={p._id} profile={p} onSendInterest={handleSendInterest} />
              ))}
              {profiles.length === 0 && (
                <p className="text-xs text-slate-500">No profiles found for selected filters.</p>
              )}
            </div>
            <Pagination
              page={pagination.page || page}
              totalPages={pagination.totalPages || 1}
              onChange={handlePageChange}
            />
          </>
        )}
      </div>
    </>
  );
};

export default BrowseProfiles;

