import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/login';

import LaedxHomePage from './pages/laedx/page'
import Explore from '@/pages/client/Explore'
// import AuthSuccess from "./pages/AuthSuccess";
import AuthSuccess from "./tools/AuthSuccess";
// import AuthSuccess from "./pages/AuthSuccess";
// import AuthSuccess from "./tools/AuthSuccess";

// candidate Components
import CandidateLayout from './components/CandidateLayout';
import RegistrationLayout from './components/RegistrationLayout';
import UploadResumePage from './pages/candidate/UploadResumePage';
import ReviewInfo from './pages/candidate/ReviewInfo';
import CompleteProfile from './pages/candidate/CompleteProfile';
import CandidateDashboard from './pages/candidate/CandidateDashboard'
import ProfilePage from './pages/candidate/ProfilePage'
import JobDetails from './pages/candidate/JobDetails'
import UserApplication from './pages/candidate/userApplications'

// CANDIDATE PAGES

// client Components
import ClientLayout from '../src/components/RecruiterLayout';
import ClientInfos from './pages/client/ClientInfos'
import Dashboard from './pages/client/Dashboard';
import JobPosts from './pages/client/JobPosts';
import CompanySettings from '@/pages/client/Settings';
import { SavedProfile } from '@/pages/client/savedProfile'
import Settings from '@/pages/candidate/Settings';
import ExplorePage from './pages/client/ExplorePage'


// admin section
import Client from '../src/pages/admin/pages/client/dashboard';
import AdminLayout from '../src/pages/admin/__layout'
import { ClientList } from '../src/pages/admin/pages/client/ListClient'
import CandidateRequetes from '../src/pages/admin/pages/candidate/candiRequest'
import { CandidateList } from '../src/pages/admin/pages/candidate/listCandidate'
import { UploadResumes } from '../src/pages/admin/pages/uploadResumes'
import { PostJobOffers } from '../src/pages/admin/pages/postJobOffers'
import { JobRequests } from '../src/pages/admin/pages/jobRequests'
import { DashboardAdmin } from '../src/pages/admin/pages/Dashboard'
// laedx Components

// import Contact from './pages/Contact'
import Careers from './pages/Careers';
import GeniricNotFound from './pages/GeniricNotFound';
import Recommended_jobs from './pages/candidate/Recommended-jobs';
import { Toaster } from "react-hot-toast";
import { SecureRoute } from './tools/ProtectRouts'
import { ProtectFillInfos } from './tools/ProtectRouts'
import { ProtectCandidateRegistration, RedirectIfAuthenticated } from './tools/ProtectRouts'
import AuthInitializer from './tools/init'

import SubmitProject from './pages/nove/noveExp'
import NoveOffers from './pages/nove/NoveOffers'
import NoveContact from './pages/nove/Contact';
import NoveAbout from './pages/nove/About';

import NoveLanding from './pages/nove/NoveLanding';

import ResetPasswordPage from './pages/ResetPwd';
import VerifyEmailPage from './pages/VerifyEmail'
import HiveXperience from './pages/HiveXperience';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Contact from './pages/Contact';
import PlanetExplosionTest from './pages/laedx/test/PlanetExplosion';


function App() {

	return (
		<div>
			<Toaster />
			<AuthInitializer />
			<Routes>

				<Route path="/" element={<LaedxHomePage />} />
				<Route path="/test" element={<PlanetExplosionTest />} />

				<Route path="/auth/success" element={<AuthSuccess />} />
				{/* <Route path="/home" element={<HiveXperience />} /> */}
				<Route path="/hive" element={<HiveXperience />} />
				<Route path='/hive/about-us' element={<AboutUs />} />
				<Route path='/hive/foraging-profile' element={<Services />} />
				<Route path='/hive/Contact' element={<Contact />} />
				<Route path='/hive/careers' element={<Careers />} />
				<Route path="/nove" element={<NoveLanding />} />
				<Route path="/nove/submit-project" element={<SubmitProject />} />
				<Route path="/nove/offers" element={<NoveOffers />} />
				<Route path="/nove/contact" element={<NoveContact />} />
				<Route path="/nove/about" element={<NoveAbout />} />
				<Route path="/reset-password/:uidb64/:token" element={<ResetPasswordPage />} />
				<Route path="/verify-email/:token" element={<VerifyEmailPage />} />
				<Route path="/login" element={
					<RedirectIfAuthenticated>
						<Login />
					</RedirectIfAuthenticated>
				} />
				<Route
					path="/login"
					element={
						<RedirectIfAuthenticated>
							<Login />
						</RedirectIfAuthenticated>
					}
				/>
				<Route
					path='/Register'
					element={
						<RedirectIfAuthenticated>
							<Register />
						</RedirectIfAuthenticated>
					}
				/>
				<Route path="/unauthorized" element={<GeniricNotFound />} />
				<Route path="*" element={<GeniricNotFound />} />
				<Route path="/candidate/" element={<SecureRoute allowedRoles={['candidate']} />}>
					<Route
						path="upload-resume/*"
						element={
							<ProtectCandidateRegistration>
								<RegistrationLayout />
							</ProtectCandidateRegistration>
						}
					>
						<Route path="preview-info" element={<UploadResumePage />} />
						<Route path="review-info" element={<ReviewInfo />} />
						<Route path="complete-profile" element={<CompleteProfile />} />
					</Route>

					<Route element={<CandidateLayout />}>
						{/* <Route path="dashboard" element={<CandidateDashboard />} />
						<Route path="profile" element={<ProfilePage />} /> */}
						<Route path="profile" element={<ProfilePage />} />
						<Route path="dashboard" element={<CandidateDashboard />} />
						<Route path="applications" element={<UserApplication />} />
						<Route path='settings' element={<Settings />} />
						<Route path="job-details/:id" element={<JobDetails />} />
						<Route path="Recommended-jobs" element={<Recommended_jobs />} />
						{/* <Route path="savedJobs" element={<SavedJobs />} /> */}
					</Route>
				</Route>


				<Route path="/client/" element={<SecureRoute allowedRoles={['client']} />}>
					<Route
						path="complete_informations"
						element={
							<ProtectFillInfos>
								<ClientInfos />
							</ProtectFillInfos>
						}
					/>
					<Route element={<ClientLayout />}>
						<Route path='explore' element={
							<ExplorePage />
						} />
						<Route path="profile" element={
							<clientProfile />
						} />
						<Route path="dashboard" element={
							<Dashboard />
						} />
						<Route path="jobs" element={
							<JobPosts />
						} />
						<Route path="candidates" element={
							<Explore />
						} />
						<Route path="settings" element={
							<CompanySettings />
						} />
						<Route path="savedProfile" element={
							<SavedProfile />
						} />
						<Route path='settings' element={<Settings />} />

					</Route>
				</Route>

				<Route path="/admin/" element={<SecureRoute allowedRoles={['candidate']} />}>
					<Route element={<AdminLayout />}>
						{/* <Route index element={<AdminDashboard />} />
						<Route path="pages/client" element={<AdminDashboard />} />
						<Route path="pages/ListClient" element={<ClientList />} /> */}
						<Route path="pages/dashboard" element={
							<DashboardAdmin />
						} />
						<Route path="pages/client" element={
							<Client />
						} />
						<Route path="pages/ListClient" element={
							<ClientList />
						} />
						<Route path="pages/candidate" element={
							<CandidateRequetes />
						} />
						<Route path="pages/listCandidate" element={
							<CandidateList />
						} />
						<Route path="pages/uploadResumes" element={
							<UploadResumes />
						} />
						<Route path="pages/job-requests" element={
							<JobRequests />
						} />

						<Route path="pages/postOffers" element={
							<PostJobOffers />
						} />
						{/* <Route path='settings' element={<Settings />} /> */}

					</Route>
				</Route>
			</Routes >
		</div >
	);
}

export default App;
