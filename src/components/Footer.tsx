import { useTranslation } from "@/hooks/useTranslation";
import { LanguageToggle } from "@/components/LanguageToggle";

export function Footer() {
  const { t } = useTranslation();
  return <footer className="py-16 px-4 border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {t('hero.title')}
              </span>
            </h3>
            <p className="text-muted-foreground mb-4">
              {t('footer.tagline')}
            </p>
            <div className="text-sm text-muted-foreground">
              {t('footer.dates')}<br />
              {t('footer.location_short')}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">{t('footer.connect')}</h4>
            <div className="space-y-2">
              <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">
                {t('footer.edge_city')}
              </a>
              <a href="/form" className="block text-muted-foreground hover:text-primary transition-colors">
                {t('footer.apply_now')}
              </a>
              
              <a href="/auth" className="block text-muted-foreground hover:text-primary transition-colors">
                {t('footer.admin_login')}
              </a>
              <div className="pt-2">
                <LanguageToggle />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">{t('footer.focus_areas')}</h4>
            <div className="flex flex-wrap gap-2">
              {["AI Agents", "Community Building", "VR/3D", "Collective Intelligence", "Social Tech"].map((tag, index) => <span key={index} className="px-3 py-1 bg-muted/50 text-muted-foreground text-xs rounded-full border border-border">
                  {tag}
                </span>)}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            {t('footer.copyright')} 
            <span className="ml-2">{t('footer.made_with')}</span>
          </p>
        </div>
      </div>
    </footer>;
}