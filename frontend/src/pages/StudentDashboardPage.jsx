import { useEffect, useState } from 'react'
import { Info, X } from 'lucide-react'
import { SmallLeafCluster } from '../components/home/BackgroundDecor'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import WelcomeSection from '../components/dashboard/WelcomeSection'
import ActivityOverview from '../components/dashboard/ActivityOverview'
import ProjectsSection from '../components/dashboard/ProjectsSection'
import RecentConversationsSection from '../components/dashboard/RecentConversationsSection'
import SavedResearchSection from '../components/dashboard/SavedResearchSection'
import {
  CreateProjectModal,
  ProfileSettingsModal,
  ProjectDetailModal,
  SavedItemModal,
} from '../components/dashboard/DashboardModals'
import {
  createProject,
  deleteSavedResearch,
  fetchConversations,
  fetchCurrentUser,
  fetchProjects,
  fetchSavedResearch,
  updateCurrentUser,
} from '../services/workspaceApi'

export default function StudentDashboardPage() {
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [conversations, setConversations] = useState([])
  const [savedItems, setSavedItems] = useState([])

  const [activeTab, setActiveTab] = useState('dashboard')
  const [statusNotice, setStatusNotice] = useState('')

  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedSavedItem, setSelectedSavedItem] = useState(null)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  useEffect(() => {
    let active = true

    async function loadDashboard() {
      const [user, loadedProjects, loadedConvs, loadedSaved] =
        await Promise.all([
          fetchCurrentUser(),
          fetchProjects(),
          fetchConversations(),
          fetchSavedResearch(),
        ])

      if (!active) return

      setProfile(user)
      setProjects(loadedProjects)
      setConversations(loadedConvs)
      setSavedItems(loadedSaved)
    }

    loadDashboard()
    return () => {
      active = false
    }
  }, [])

  const handleCreateProject = async ({ name, description }) => {
    setStatusNotice('')
    try {
      const created = await createProject({ name, description })
      if (created) {
        setProjects((prev) => [created, ...prev])
      }
    } catch {
      setStatusNotice(
        `Could not create project "${name}" — OriginAI backend API is not connected yet.`
      )
    }
  }

  const handleRemoveSavedItem = async (itemId) => {
    setStatusNotice('')
    try {
      await deleteSavedResearch(itemId)
      setSavedItems((prev) => prev.filter((item) => item.id !== itemId))
    } catch {
      setStatusNotice(
        'Could not remove saved item — OriginAI backend API is not connected yet.'
      )
    }
  }

  const handleSaveProfile = async (nextProfile) => {
    setStatusNotice('')
    try {
      const updated = await updateCurrentUser(nextProfile)
      setProfile(updated || nextProfile)
    } catch {
      setStatusNotice(
        'Could not update profile — OriginAI backend API is not connected yet.'
      )
    }
  }

  return (
    <div className="relative min-h-screen bg-frost-white text-ink-primary overflow-x-hidden">
      {/* Subtle minimal organic backdrop matching OriginAI palette */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-12 h-80 w-80 rounded-[52%_48%_58%_42%/46%_54%_46%_54%] bg-sky-brand/13 blur-md" />
        <div className="absolute -right-24 bottom-12 h-96 w-96 rounded-[56%_44%_46%_54%/50%_58%_42%_50%] bg-sage-brand/16 blur-md" />
        <SmallLeafCluster className="hidden xl:block absolute left-6 bottom-8 w-20 opacity-60" />
        <SmallLeafCluster
          flip
          className="hidden xl:block absolute right-6 top-24 w-20 opacity-60"
        />
      </div>

      {/* Dashboard Navigation */}
      <DashboardNavbar
        profile={profile}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-7 sm:py-9 space-y-7 sm:space-y-8">
        {statusNotice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-sky-brand/30 px-4 py-2.5 text-xs sm:text-sm text-ink-secondary shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <Info className="w-4 h-4 text-sky-brand-dark shrink-0" />
              <span>{statusNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusNotice('')}
              aria-label="Dismiss notice"
              className="rounded-lg p-1 text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1. Welcome & 2. Quick Research Actions */}
        <WelcomeSection profile={profile} />

        {/* 3. Activity Overview */}
        <ActivityOverview
          projectsCount={projects.length}
          conversationsCount={conversations.length}
          savedCount={savedItems.length}
        />

        {/* 4. My Projects */}
        <ProjectsSection
          projects={projects}
          onOpenCreateModal={() => setIsCreateProjectOpen(true)}
          onSelectProject={setSelectedProject}
        />

        {/* 5. Recent Conversations & 6. Saved Research */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <RecentConversationsSection conversations={conversations} />
          <SavedResearchSection
            savedItems={savedItems}
            onSelectItem={setSelectedSavedItem}
            onRemoveItem={handleRemoveSavedItem}
          />
        </div>
      </main>

      {/* Modals */}
      <CreateProjectModal
        isOpen={isCreateProjectOpen}
        onClose={() => setIsCreateProjectOpen(false)}
        onCreate={handleCreateProject}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <SavedItemModal
        item={selectedSavedItem}
        onClose={() => setSelectedSavedItem(null)}
      />

      {isSettingsOpen && (
        <ProfileSettingsModal
          isOpen={isSettingsOpen}
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  )
}
