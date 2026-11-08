import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { HomePage } from '@/pages/HomePage';
import { ExploreFarmPage } from '@/pages/ExploreFarmPage';
import { StoryHubPage } from '@/pages/StoryHubPage';
import { ChapterPage } from '@/pages/ChapterPage';
import { CharactersPage } from '@/pages/CharactersPage';
import { CharacterProfilePage } from '@/pages/CharacterProfilePage';
import { CommandmentsPage } from '@/pages/CommandmentsPage';
import { ExperiencesHubPage } from '@/pages/ExperiencesHubPage';
import { AboutPage } from '@/pages/AboutPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="explore" element={<ExploreFarmPage />} />
          <Route path="story" element={<StoryHubPage />} />
          <Route path="story/:chapterId" element={<ChapterPage />} />
          {/* Backward compatibility alias */}
          <Route path="chapter/:chapterId" element={<ChapterPage />} />
          <Route path="characters" element={<CharactersPage />} />
          <Route path="characters/:characterId" element={<CharacterProfilePage />} />
          <Route path="commandments" element={<CommandmentsPage />} />
          <Route
            path="timeline"
            element={<ExperiencesHubPage feature="timeline" />}
          />
          <Route
            path="propaganda"
            element={<ExperiencesHubPage feature="propaganda" />}
          />
          <Route
            path="windmill"
            element={<ExperiencesHubPage feature="windmill" />}
          />
          <Route
            path="relationships"
            element={<ExperiencesHubPage feature="relationships" />}
          />
          <Route path="quiz" element={<ExperiencesHubPage feature="quiz" />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
