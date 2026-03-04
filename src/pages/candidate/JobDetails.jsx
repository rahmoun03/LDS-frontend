// import React from 'react'
import JobMatch from './component/OffersMatch'
// import Aibee from '../../../public/svg/bee'
import { LoaderPinwheel } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useParams } from 'react-router-dom';
import { applieToOffers } from '../../api/offers'
import { GetJobsById } from '../../api/jobs'





// --- SVG Icons (can be moved to a separate file or library) ---
const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
);
const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
);
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
);
const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);
const LinkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72" /></svg>
);
const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);


// --- Component: JobDescription ---
const JobDescription = ({ title, description, id }) => {

    const handleApplay = () => {
        applieToOffers(id)
    }

    return (
        <div className="w-full lg:w-2/3 lg:pr-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">{title}</h1>
            <hr className="mb-8" />

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Who are we looking for</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">What you will be doing</h2>
                {/* Placeholder content */}
                <p className="text-gray-600 leading-relaxed">Details about the role's responsibilities will be listed here.</p>
            </section>


            <ApplyNowButton
                handleApplay={handleApplay}
                className="w-full sm:w-auto" />
        </div>
    )
}


// --- Component: JobSummaryCard ---
const JobSummaryCard = ({ data }) => (
    <div className="bg-gray-100    p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Job Summary</h3>
        <div className="space-y-5">
            <SummaryItem icon={<LocationIcon />} label="Location" value={data?.location} />
            <SummaryItem icon={<BriefcaseIcon />} label="Job Type" value={data?.type} />
            <SummaryItem icon={<CalendarIcon />} label="Date posted" value={data?.created_at} />
            <SummaryItem icon={<BriefcaseIcon />} label="Experience" value={data?.experience_level} />
            <SummaryItem icon={<CalendarIcon />} label="roles" value={data?.roles.name} />
            {/* <SummaryItem icon={<CalendarIcon />} label="Working Days" value={`${data.workingDays}. Weekend: ${data.weekend}`} /> */}
        </div>
        {/* <a href="#" className="text-[#1F325A] font-semibold mt-6 inline-block hover:underline">View all job</a> */}
    </div>
);

// --- Component: SummaryItem ---
const SummaryItem = ({ icon, label, value }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 mr-4 mt-1">{icon}</div>
        <div>
            <p className="font-semibold text-gray-700">{label}</p>
            <p className="text-gray-600">{value} {label === 'Experience' && 'Year'}</p>
        </div>
    </div>
);


// --- Component: ShareButton ---
const ShareButton = ({ icon }) => (
    <button className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
        {icon}
    </button>
);

// --- Component: ApplyNowButton ---
const ApplyNowButton = ({ handleApplay, className = '' }) => {
    return (
        <button
            onClick={handleApplay}
            className={`bg-primary-500 text-white font-bold py-3 px-8  rounded-lg hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50 ${className}`}>
            Apply Now
        </button>
    )
}


const MatchingInProgress = () => {
    const boxRef = useRef();

    useEffect(() => {
        if (boxRef.current) {
            gsap.fromTo(
                boxRef.current,
                { x: 300, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.7, ease: "power2.out" }
            );
        }
    }, []);

    return (
        <div className='fixed bottom-45 right-0 z-50'>
            <div
                ref={boxRef}
                className="text-center p-8 h-20 flex flex-row-reverse items-center bg-white shadow-lg rounded-l-full"
            >
                <p className="text-lg text-gray-700">Hey there! Our AI is matching between your resume and this job offer.</p>
            </div>
        </div>
    );
};
const AIAssistantButton = () => {
    const [isAiMatch, setAiMatch] = useState(false);
    const btnRef = useRef();

    useEffect(() => {
        if (btnRef.current) {
            gsap.to(btnRef.current, {
                y: -40,
                repeat: -10,
                yoyo: true,
                duration: 0.8,
                ease: "power1.inOut"
            });
        }
    }, []);

    const handleClick = () => setAiMatch(true);

    if (isAiMatch) {
        return <JobMatch setAiMatch={setAiMatch} />;
    }

    return (
        <div
            ref={btnRef}

            className="fixed bottom-8 right-0 z-50 bg-white rounded-l-full transition-all duration-300 ease-in-out flex items-center justify-center p-4 shadow-2xl border border-gray-300">
            <button
                // ref={btnRef}
                onClick={handleClick}
                className="bg-gray-200 rounded-full"
                aria-label="AI Assistant"
            >
                {/* <img src={Aibee} alt="AI Assistant" className="w-20 h-20" /> */}
                <svg width="50" height="50" viewBox="0 0 2835 2835" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1582.27 1276.26C1682.91 1419.46 1733.24 1593.07 1712.76 1789.11C1686.92 2036.38 1416.52 2217.33 1416.52 2217.33C1416.52 2217.33 1138.36 2015.71 1120.28 1789.11C1104.6 1592.69 1153.09 1419.29 1252.07 1276.26H1582.27Z" fill="#FFC712" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1605.66 1259.83C1710.11 1408.45 1762.44 1588.62 1741.18 1792.08C1714.15 2050.86 1432.41 2241.09 1432.41 2241.09C1422.47 2247.74 1409.43 2247.5 1399.74 2240.47C1399.74 2240.47 1296.49 2165.7 1209.89 2055.39C1150.49 1979.73 1099.46 1887.51 1091.79 1791.38C1075.55 1587.84 1126 1408.21 1228.57 1260C1233.91 1252.29 1242.69 1247.68 1252.07 1247.68H1582.27C1591.58 1247.68 1600.31 1252.22 1605.66 1259.83ZM1567.25 1304.84H1267.23C1177.48 1440.29 1134.11 1603.14 1148.77 1786.84C1155.57 1872 1202.22 1953.06 1254.85 2020.09C1316.12 2098.14 1386.23 2157.31 1417.17 2181.82C1474.68 2139.33 1663.48 1985.7 1684.33 1786.14C1703.46 1603.04 1658.48 1440.25 1567.25 1304.84Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1417.32 787.012C1590.51 786.641 1648.19 895.422 1648.19 1028.95C1648.19 1162.49 1544.74 1270.9 1417.32 1270.9C1289.91 1270.9 1186.46 1162.49 1186.46 1028.95C1186.46 895.422 1247.89 787.371 1417.32 787.012Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M752.587 1523.87C590.145 1503.69 445.407 1370.36 451.415 1225.67C457.106 1088.65 615.165 978.109 761.157 959.809C1031.54 925.91 1249.76 1062.01 1411.54 1251.46L1412.07 1251.47C1411.98 1251.58 1411.89 1251.68 1411.8 1251.79C1411.89 1251.9 1411.97 1252.01 1412.06 1252.12L1411.53 1252.11C1247.63 1430.84 1023.01 1557.47 752.587 1523.87Z" fill="#EBEBEB" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1430.4 1229.54C1433.59 1232.2 1436.21 1235.58 1438.02 1239.5C1439.9 1243.56 1440.76 1247.92 1440.64 1252.23C1440.62 1256.54 1439.63 1260.87 1437.64 1264.88C1435.69 1268.78 1432.92 1272.1 1429.6 1274.68C1259.94 1458.24 1027.77 1586.87 749.059 1552.23C571.833 1530.21 416.305 1382.35 422.86 1224.49C425.419 1162.87 454.72 1105.71 500.259 1058.36C565.348 990.672 663.77 943.211 757.602 931.449C1036.66 896.461 1262.76 1034.65 1430.4 1229.54ZM1373.29 1251.09C1219.48 1078.72 1015.73 956.691 764.712 988.172C683.352 998.371 597.899 1039.29 541.462 1097.98C505.977 1134.87 481.966 1178.85 479.973 1226.86C474.509 1358.38 608.45 1477.16 756.11 1495.51C1007.27 1526.72 1217.06 1413.56 1373.29 1251.09Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1037.16 1678.17C914.459 1720.75 764.685 1676.59 718.232 1571.49C674.248 1471.96 748.002 1337.86 845.505 1273.65C1026.09 1154.72 1229.14 1175.09 1410.72 1253.23L1411.1 1253.05C1411.08 1253.16 1411.05 1253.26 1411.02 1253.37C1411.12 1253.42 1411.22 1253.47 1411.32 1253.52L1410.95 1253.7C1356.93 1438.39 1241.44 1607.28 1037.16 1678.17Z" fill="#EBEBEB" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1418.35 1225.4C1422.21 1226.41 1425.88 1228.24 1429.09 1230.84C1432.55 1233.65 1435.24 1237.15 1437.04 1241.05C1438.91 1244.91 1439.92 1249.21 1439.9 1253.66C1439.88 1257.85 1438.95 1261.89 1437.25 1265.54C1380.26 1457.28 1258.85 1631.49 1046.53 1705.17C909.746 1752.64 743.871 1700.21 692.09 1583.04C671.742 1537 672.445 1484.58 688.715 1433.48C711.707 1361.25 766.035 1291.76 829.785 1249.78C1017.8 1125.95 1229.01 1144.84 1418.35 1225.4ZM1376.06 1269.81C1209.25 1203.49 1025.45 1189.36 861.222 1297.51C807.969 1332.59 762.39 1390.48 743.183 1450.82C731.316 1488.09 729.531 1526.35 744.375 1559.94C785.5 1652.99 919.156 1688.87 1027.79 1651.17C1213.68 1586.66 1321.79 1436.45 1376.06 1269.81Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M2082.06 1523.87C2244.5 1503.69 2389.24 1370.36 2383.23 1225.67C2377.54 1088.65 2219.48 978.109 2073.49 959.809C1803.11 925.91 1584.88 1062.01 1423.1 1251.46L1422.58 1251.47C1422.67 1251.58 1422.76 1251.68 1422.84 1251.79C1422.76 1251.9 1422.67 1252.01 1422.59 1252.12L1423.11 1252.11C1587.02 1430.84 1811.64 1557.47 2082.06 1523.87Z" fill="#EBEBEB" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1404.25 1229.54C1571.89 1034.65 1797.99 896.461 2077.04 931.449C2170.88 943.211 2269.3 990.672 2334.39 1058.36C2379.93 1105.71 2409.23 1162.87 2411.79 1224.49C2418.34 1382.35 2262.82 1530.21 2085.59 1552.23C1806.88 1586.87 1574.71 1458.24 1405.04 1274.68C1401.73 1272.1 1398.96 1268.78 1397.01 1264.88C1395.01 1260.87 1394.02 1256.54 1394.01 1252.23C1393.89 1247.92 1394.75 1243.56 1396.63 1239.5C1398.43 1235.58 1401.06 1232.2 1404.25 1229.54ZM1461.36 1251.09C1617.58 1413.56 1827.37 1526.72 2078.54 1495.51C2226.2 1477.16 2360.14 1358.38 2354.67 1226.86C2352.68 1178.85 2328.67 1134.87 2293.19 1097.98C2236.75 1039.29 2151.29 998.371 2069.93 988.172C1818.92 956.691 1615.17 1078.72 1461.36 1251.09Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1797.48 1678.17C1920.19 1720.75 2069.96 1676.59 2116.41 1571.49C2160.4 1471.96 2086.64 1337.86 1989.14 1273.65C1808.56 1154.72 1605.5 1175.09 1423.92 1253.23L1423.55 1253.05C1423.57 1253.16 1423.6 1253.26 1423.62 1253.37C1423.52 1253.42 1423.42 1253.47 1423.32 1253.52L1423.7 1253.7C1477.71 1438.39 1593.21 1607.28 1797.48 1678.17Z" fill="#EBEBEB" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1397.61 1241.05C1399.41 1237.15 1402.09 1233.65 1405.55 1230.84C1408.77 1228.24 1412.44 1226.41 1416.3 1225.4C1605.64 1144.84 1816.85 1125.95 2004.86 1249.78C2068.61 1291.76 2122.94 1361.25 2145.93 1433.48C2162.2 1484.58 2162.9 1537 2142.55 1583.04C2090.77 1700.21 1924.9 1752.64 1788.11 1705.17C1575.79 1631.49 1454.39 1457.28 1397.4 1265.54C1395.7 1261.89 1394.76 1257.85 1394.74 1253.66C1394.72 1249.21 1395.74 1244.91 1397.61 1241.05ZM1458.59 1269.81C1512.86 1436.45 1620.97 1586.66 1806.85 1651.17C1915.49 1688.87 2049.15 1652.99 2090.27 1559.94C2105.11 1526.35 2103.33 1488.09 2091.46 1450.82C2072.26 1390.48 2026.68 1332.59 1973.42 1297.51C1809.19 1189.36 1625.4 1203.49 1458.58 1269.81" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1703.83 1715.8C1718.81 1710.84 1734.99 1718.97 1739.94 1733.95C1744.9 1748.93 1736.77 1765.11 1721.79 1770.06C1523.25 1835.77 1320.41 1837.47 1113.01 1770.11C1098 1765.24 1089.78 1749.1 1094.65 1734.1C1099.52 1719.1 1115.66 1710.87 1130.66 1715.75C1325.94 1779.17 1516.91 1777.66 1703.83 1715.8Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1653.31 1921.61C1668.53 1917.47 1684.25 1926.47 1688.38 1941.7C1692.51 1956.92 1683.51 1972.63 1668.29 1976.77C1503.99 2021.39 1336.75 2022.22 1166.43 1976.45C1151.19 1972.36 1142.15 1956.66 1146.24 1941.43C1150.34 1926.2 1166.03 1917.15 1181.26 1921.25C1341.47 1964.3 1498.77 1963.57 1653.31 1921.61Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1480.73 2128.75C1496.47 2127.63 1510.15 2139.5 1511.27 2155.23C1512.39 2170.96 1500.52 2184.64 1484.79 2185.77C1438.07 2189.09 1391.13 2188.88 1343.94 2185.09C1328.22 2183.82 1316.48 2170.03 1317.74 2154.31C1319.01 2138.59 1332.8 2126.85 1348.52 2128.11C1392.81 2131.67 1436.88 2131.86 1480.73 2128.75Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1588.14 1529.19C1603.61 1526.1 1618.68 1536.15 1621.77 1551.62C1624.86 1567.09 1614.81 1582.16 1599.34 1585.25C1479.64 1609.16 1358.39 1609.87 1235.52 1586.3C1220.03 1583.33 1209.86 1568.34 1212.84 1552.85C1215.81 1537.36 1230.8 1527.19 1246.29 1530.16C1361.74 1552.31 1475.67 1551.67 1588.14 1529.19Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1359.31 837.66C1368.59 850.422 1365.77 868.309 1353.02 877.59C1340.26 886.871 1322.37 884.051 1313.09 871.289C1264.9 805.07 1207.94 742.129 1137.63 684.199C1125.45 674.172 1123.71 656.141 1133.74 643.969C1143.78 631.789 1161.8 630.051 1173.98 640.078C1248.23 701.27 1308.41 767.719 1359.31 837.66Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1115.05 543.422C1157.83 543.422 1192.56 578.148 1192.56 620.93C1192.56 663.699 1157.83 698.43 1115.05 698.43C1072.28 698.43 1037.55 663.699 1037.55 620.93C1037.55 578.148 1072.28 543.422 1115.05 543.422Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1521.56 871.289C1512.27 884.051 1494.38 886.871 1481.63 877.59C1468.87 868.309 1466.05 850.422 1475.34 837.66C1526.23 767.719 1586.41 701.262 1660.67 640.078C1672.84 630.051 1690.87 631.789 1700.9 643.969C1710.93 656.141 1709.19 674.172 1697.02 684.199C1626.71 742.129 1569.74 805.07 1521.56 871.289Z" fill="black" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1719.59 543.422C1676.82 543.422 1642.09 578.148 1642.09 620.93C1642.09 663.699 1676.82 698.43 1719.59 698.43C1762.37 698.43 1797.1 663.699 1797.1 620.93C1797.1 578.148 1762.37 543.422 1719.59 543.422Z" fill="black" />
                </svg>
            </button>
        </div>
    );
};

// --- Main App Component ---
function JobDetails() {
    let { id } = useParams();
    const [showMatching, setShowMatching] = useState(false);
    const [isjobs, setIsJobs] = useState([]);

    useEffect(() => {
        // Show after 5 seconds
        const showTimer = setTimeout(() => setShowMatching(true), 1000);
        // Hide after 20 seconds (from mount, so 15s after showing)
        const hideTimer = setTimeout(() => setShowMatching(false), 10000);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, []);
    const handleApplay = () => {
        applieToOffers(id)
    }
    useEffect(() => {
        const getById = async () => {
            const res = await GetJobsById(id);
            setIsJobs(res);
        }
        getById();
    }, [])

    console.log('this is the current job : ', isjobs.jobs)
    return (
        <div className="  font-sans w-full p-6 pb-22">
            <div className=" mx-auto p-22 bg-white rounded-xl">
                <div className="flex flex-col lg:flex-row">
                    <JobDescription title={isjobs?.jobs?.title} description={isjobs.jobs?.description} id={id} />
                    <aside className="w-full lg:w-1/3 lg:pl-8 mt-12 lg:mt-0">
                        <div className="sticky top-12">
                            <ApplyNowButton handleApplay={handleApplay} className="w-full mb-6" />
                            <JobSummaryCard data={isjobs.jobs} />
                            {/* <ShareJob /> */}
                        </div>
                    </aside>

                </div>
            </div>
            <AIAssistantButton />
            {showMatching && <MatchingInProgress />}
        </div>
    );
}


export default JobDetails



