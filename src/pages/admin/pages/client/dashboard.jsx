import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import RequestCard from "./RequestCard";
// import { ClientSidev } from "../../../api/client";
import toast from "react-hot-toast";
import { MoveUpRight, CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ReqTable } from '../../../../components/shared/RequestsPagination'


const Dashboard = () => {
    const [showFeed, setShowFeed] = useState(true);

    return (
        <div className="w-full min-h-screen  relative">
            <ReqTable />
        </div>
    );
};

export default Dashboard;
