import { listCompanies } from "../services/companyService";
import type { Company } from "../types/crm";
import React from "react";
import NewCompany from "../components/Companies/NewCompany";
import ShowCompanies from "../components/Companies/ShowCompanies";

export default function Companies() {
    const [showForm, setShowform] = React.useState(false);
    const [companies, setCompanies] = React.useState<Company[]>([]);
    React.useEffect(() => {
        async function fetchCompanies() {
            let mock = await listCompanies();
            setCompanies(mock);
        }
        fetchCompanies();
    }, []);

    return (
        <div className="space-y-4">
            <h1>Companies Page</h1>
            <p className="text-slate-600">This is the companies page.</p>
            <button
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                onClick={() => setShowform(true)}
            >
                New Company
            </button>
            {showForm && (
                <NewCompany
                    setShowform={setShowform}
                    onCreated={(company) => setCompanies((prev) => [...prev, company])}
                />
            )}
            <ShowCompanies clist={companies} />
        </div>
    );
}
