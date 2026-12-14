import { useState } from 'react'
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
  DEFAULT_STUDENT_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_RECENT_CONVERSATIONS,
  INITIAL_SAVED_RESEARCH,
} from '../data/dashboardData'

let projectCounter = 10

export default function StudentDashboardPage() {
  const [profile, setProfile] = useState(DEFAULT_STUDENT_PROFILE)
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [conversations] = useState(INITIAL_RECENT_CONVERSATIONS)
  const [savedItems, setSavedItems] = useState(INITIAL_SAVED_RESEARCH)

  const [activeTab, setActiveTab] = useState('dashboard')
  const [previewEmpty, setPreviewEmpty] = useState(false)

  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedSavedItem, setSelectedSavedItem] = useState(null)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const visibleProjects = previewEmpty ? [] : projects
  const visibleConversations = previewEmpty ? [] : conversations
  const visibleSavedItems = previewEmpty ? [] : savedItems

  const handleCreateProject = ({ name, description }) => {
    projectCounter += 1
    const newProject = {
      id: `proj-${projectCounter}`,
      name,
      description,
      conversationsCount: 0,
      documentsCount: 0,
      updatedAt: 'Just now',
      documents: [],
    }
    setProjects((prev) => [newProject, ...prev])
    if (previewEmpty) setPreviewEmpty(false)
  }

  const handleRemoveSavedItem = (itemId) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== itemId))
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
        previewEmpty={previewEmpty}
        onTogglePreviewEmpty={() => setPreviewEmpty((prev) => !prev)}
      />

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-7 sm:py-9 space-y-7 sm:space-y-8">
        {/* 1. Welcome & 2. Quick Research Actions */}
        <WelcomeSection profile={profile} />

        {/* 3. Activity Overview */}
        <ActivityOverview
          projectsCount={visibleProjects.length}
          conversationsCount={visibleConversations.length}
          savedCount={visibleSavedItems.length}
        />

        {/* 4. My Projects */}
        <ProjectsSection
          projects={visibleProjects}
          onOpenCreateModal={() => setIsCreateProjectOpen(true)}
          onSelectProject={setSelectedProject}
        />

        {/* 5. Recent Conversations & 6. Saved Research */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <RecentConversationsSection conversations={visibleConversations} />
          <SavedResearchSection
            savedItems={visibleSavedItems}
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
          onSave={setProfile}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  )
}
