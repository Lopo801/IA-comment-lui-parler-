
import React from 'react';
import { SummarySection } from './components/SummarySection';
import { FrameworkIcon, KeyIcon, IterateIcon, MultimodalIcon, ShieldIcon } from './components/icons';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 min-h-screen font-sans antialiased">
      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <header className="text-center mb-10 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">Maîtriser l'IA Générative</h1>
          <p className="text-lg text-cyan-400">Synthèse des meilleures pratiques pour des résultats optimaux</p>
        </header>

        <div className="space-y-12">
          <SummarySection title="Le Cadre de Création de Requêtes" icon={<FrameworkIcon />}>
            <p className="mb-4 text-slate-400">Pour obtenir des résultats excellents, un prompt doit être structuré. Le cadre d'incitation est un processus en 5 étapes pour guider l'IA efficacement.</p>
            <ul className="list-disc list-inside space-y-3 pl-2">
              <li><span className="font-semibold text-white">Tâche :</span> Décrire précisément ce que l'IA doit accomplir. Inclure un <span className="text-amber-400">persona</span> (ex: "Tu es un chef cuisinier 5 étoiles") et un <span className="text-amber-400">format</span> (ex: "liste à puces", "tableau").</li>
              <li><span className="font-semibold text-white">Contexte :</span> Fournir les informations de fond nécessaires pour que l'IA comprenne les objectifs, le public cible et les contraintes.</li>
              <li><span className="font-semibold text-white">Références :</span> Donner des exemples concrets du style ou du contenu attendu. Cela aide l'IA à mieux cerner le résultat désiré.</li>
              <li><span className="font-semibold text-white">Évaluer :</span> Analyser de manière critique la réponse de l'IA. Est-elle précise, pertinente et conforme à la demande initiale ?</li>
              <li><span className="font-semibold text-white">Itérer (Répéter) :</span> Affiner la requête initiale en fonction de l'évaluation pour améliorer le résultat. L'itération est la clé pour atteindre la perfection.</li>
            </ul>
          </SummarySection>

          <SummarySection title="L'Approche Itérative : Le Secret de la Précision" icon={<IterateIcon />}>
            <p className="mb-4 text-slate-400">L'itération est le processus d'amélioration continue de votre prompt. Il est rare d'obtenir un résultat parfait du premier coup. L'ajustement progressif est essentiel.</p>
            <ul className="list-disc list-inside space-y-3 pl-2">
                <li><span className="font-semibold text-white">Clarifier et affiner :</span> Si le résultat n'est pas satisfaisant, continuez à clarifier ce dont vous avez besoin jusqu'à ce qu'il soit parfait.</li>
                <li><span className="font-semibold text-white">Décomposer les requêtes :</span> Pour les tâches complexes, diviser la demande en plusieurs prompts plus petits et plus simples.</li>
                <li><span className="font-semibold text-white">Reformuler :</span> Essayer une formulation différente ou une tâche analogue si un prompt ne fonctionne pas comme prévu.</li>
                <li><span className="font-semibold text-white">Ajouter des contraintes :</span> Spécifier des limites (longueur, style, éléments à exclure) pour orienter plus précisément la réponse de l'IA.</li>
            </ul>
          </SummarySection>

          <SummarySection title="Comprendre les Requêtes Multimodales" icon={<MultimodalIcon />}>
            <p className="mb-4 text-slate-400">Une requête multimodale combine plusieurs types de contenus (texte, image, son) pour obtenir une réponse plus riche et créative.</p>
            <ul className="list-disc list-inside space-y-3 pl-2">
              <li><span className="font-semibold text-white">Définition :</span> C'est une demande faite à une IA qui intègre plus qu'un simple texte, par exemple une photo accompagnée d'une consigne écrite.</li>
              <li><span className="font-semibold text-white">Utilité :</span> Permet de traduire une image en texte (accessibilité), de générer un visuel à partir d'un audio, ou d'enrichir une histoire avec des ambiances sonores.</li>
              <li><span className="font-semibold text-white">Formulation :</span> Utiliser le même cadre de création de requêtes (Tâche, Contexte, etc.) en l'appliquant à chaque modalité pour guider l'IA.</li>
            </ul>
          </SummarySection>

          <SummarySection title="Utilisation Responsable de l'IA" icon={<ShieldIcon />}>
            <p className="mb-4 text-slate-400">L'IA est un outil puissant mais doit être utilisée avec discernement. La vigilance humaine est indispensable pour garantir des résultats justes, utiles et éthiques.</p>
            <ul className="list-disc list-inside space-y-3 pl-2">
              <li><span className="font-semibold text-white">Risques à connaître :</span>
                <ul className="list-['-_'] list-inside ml-6 mt-2 space-y-2">
                    <li><span className="text-red-400">Biais et stéréotypes :</span> L'IA peut reproduire les préjugés présents dans ses données. Utiliser un langage inclusif et varié pour les éviter.</li>
                    <li><span className="text-red-400">Hallucinations :</span> L'IA peut inventer des informations. Toujours vérifier les sources et croiser les faits.</li>
                    <li><span className="text-red-400">Incohérences :</span> L'IA peut mal interpréter le contexte ou les expressions idiomatiques. Fournir des références claires.</li>
                </ul>
              </li>
              <li><span className="font-semibold text-white">Approche "Human-in-the-loop" :</span> Un humain doit toujours valider les résultats de l'IA avant de les utiliser ou de les diffuser.</li>
              <li><span className="font-semibold text-white">Usage Professionnel :</span>
                <ul className="list-['-_'] list-inside ml-6 mt-2 space-y-2">
                    <li>Vérifier la conformité avec les règles de l'entreprise.</li>
                    <li>Protéger la confidentialité des données sensibles.</li>
                    <li>Obtenir l'approbation des responsables avant usage.</li>
                </ul>
              </li>
            </ul>
          </SummarySection>
        </div>
      </main>
    </div>
  );
};

export default App;
