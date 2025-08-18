import React, { useState, useEffect } from "react";

const Faculty = () => {
    const [loading, setLoading] = useState(true);
    const [faculty, setFaculty] = useState([]);

    useEffect(() => {
        const fetchFaculty = async () => {
            try {
                setLoading(true);
                const response = await fetch("/api/faculty", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setFaculty(data);
                } else {
                    console.error("Failed to fetch faculty");
                }
            } catch (error) {
                console.error("Failed to fetch faculty:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFaculty();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">
                        Loading faculty information...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-white py-16 border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Faculty & Staff Directory
                        </h1>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Meet our dedicated team of educators and staff at
                            Taft National High School.
                        </p>
                    </div>
                </div>
            </section>

            {/* Faculty Display Section */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-12">
                        {/* School Leadership */}
                        <div className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                    School Leadership
                                </h2>
                                <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full"></div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Principal */}
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <div className="text-center mb-6">
                                        <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Principal.jpg"
                                                alt="Dr. Manuel B. Dayondon"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-5xl font-bold text-gray-600">
                                                    D
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 font-medium text-lg mb-2">
                                            Secondary School Principal - IV
                                        </p>
                                        <h3 className="text-2xl font-bold text-gray-900">
                                            𝐃𝐫. 𝐌𝐚𝐧𝐮𝐞𝐥 𝐁. 𝐃𝐚𝐲𝐨𝐧𝐝𝐨𝐧
                                        </h3>
                                    </div>

                                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                        <p className="text-gray-700 leading-relaxed text-base">
                                            A seasoned leader and true academic
                                            at heart, Dr. Manuel B. Dayondon now
                                            serves as the School Principal IV of
                                            Taft National High School—bringing
                                            with him decades of experience,
                                            wisdom, and a deep understanding of
                                            the school he once called home.
                                            Before assuming the principalship,
                                            he served as Assistant Principal of
                                            Taft NHS, and previously led several
                                            schools with excellence: San Jose
                                            National High School, Cabrera-Altres
                                            National High School, Anomar
                                            National High School, and Mat-i
                                            National High School. A former
                                            teacher of both Taft NHS and Surigao
                                            City National High School, he
                                            remains rooted in the classroom as a
                                            graduate school instructor at St.
                                            Paul University Surigao. Dr.
                                            Dayondon is not just an
                                            administrator—he is a mentor,
                                            scholar, and steady hand guiding the
                                            entire Taft NHS community forward.
                                        </p>
                                    </div>
                                </div>

                                {/* Head Principal */}
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <div className="text-center mb-6">
                                        <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Head Principal.jpg"
                                                alt="Mrs. Mary Ann E. Gubaton"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-5xl font-bold text-gray-600">
                                                    M
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 font-medium text-lg mb-2">
                                            Assistant School Principal
                                        </p>
                                        <h3 className="text-2xl font-bold text-gray-900">
                                            𝐌𝐫𝐬. 𝐌𝐚𝐫𝐲 𝐀𝐧𝐧 𝐄. 𝐆𝐮𝐛𝐚𝐭𝐨𝐧
                                        </h3>
                                    </div>

                                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                        <p className="text-gray-700 leading-relaxed text-base">
                                            As the Assistant School Principal of
                                            Taft National High School, Mrs. Mary
                                            Ann E. Gubaton is known not only for
                                            her firm leadership but also for her
                                            motherly presence that brings
                                            comfort and calm to both students
                                            and teachers alike. Her nurturing
                                            approach to administration fosters a
                                            culture of support, discipline, and
                                            mutual respect within the school.
                                            Always approachable and
                                            understanding, Ma'am Gubaton is the
                                            kind of leader who balances
                                            structure with heart—making her an
                                            indispensable figure in the
                                            day-to-day life of the Taft NHS
                                            community.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Grade 7 Teachers */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 text-center">
                                Grade 7 Teachers
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher1.jpg"
                                                alt="APRILROSE M. ARANA"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    A
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            APRILROSE M. ARANA
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher III
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 7 - Rodriguez
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher2.jpg"
                                                alt="MARIA SANTOS"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    M
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            MARIA SANTOS
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher II
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 7 - Mathematics
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher3.jpg"
                                                alt="JUAN DELA CRUZ"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    J
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            JUAN DELA CRUZ
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher I
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 7 - Science
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Grade 8 Teachers */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 text-center">
                                Grade 8 Teachers
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher4.jpg"
                                                alt="ANNA LEE GARCIA"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    A
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            ANNA LEE GARCIA
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher III
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 8 - English
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher5.jpg"
                                                alt="CARLOS MENDOZA"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    C
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            CARLOS MENDOZA
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher II
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 8 - Social Studies
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher6.jpg"
                                                alt="LUCIA PEREZ"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    L
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            LUCIA PEREZ
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher I
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 8 - Filipino
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Grade 9 Teachers */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 text-center">
                                Grade 9 Teachers
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher7.jpg"
                                                alt="ROBERTO SILVA"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    R
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            ROBERTO SILVA
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher III
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 9 - Mathematics
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher8.jpg"
                                                alt="ELENA RODRIGUEZ"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    E
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            ELENA RODRIGUEZ
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher II
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 9 - Science
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher9.jpg"
                                                alt="MIGUEL TORRES"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    M
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            MIGUEL TORRES
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher I
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 9 - English
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Grade 10 Teachers */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 text-center">
                                Grade 10 Teachers
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher10.jpg"
                                                alt="ISABEL MARTINEZ"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    I
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            ISABEL MARTINEZ
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher III
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 10 - Mathematics
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher11.jpg"
                                                alt="ANTONIO LOPEZ"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    A
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            ANTONIO LOPEZ
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher II
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 10 - Science
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="text-center">
                                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                            <img
                                                src="/images/Teacher12.jpg"
                                                alt="CARMEN VARGAS"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                            <div
                                                className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center"
                                                style={{ display: "none" }}
                                            >
                                                <span className="text-2xl font-bold text-gray-600">
                                                    C
                                                </span>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                            CARMEN VARGAS
                                        </h4>
                                        <p className="text-gray-600 text-sm">
                                            Teacher I
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Grade 10 - Filipino
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Faculty;
