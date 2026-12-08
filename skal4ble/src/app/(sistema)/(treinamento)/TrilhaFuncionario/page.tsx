'use client';

import { createPortal } from 'react-dom';
import { GraduationCap, X } from 'lucide-react';
import styles from './trilha.module.css';
import { useTrilhaFuncionario } from '@/src/hooks/treinamentoAuth/useTreinamentoAuth';


export default function TrilhaFuncionarioPage() {
  const {
    DIVISOES, TRILHAS_FIXAS,
    carregando, erro, gameficacao, nomeExibicao,
    trilhaAtiva, setTrilhaAtiva, trilhaAtualInfo,
    eloAtual, proximoElo, eloSelecionado, setEloSelecionadoId,
    recompensaSelecionada, progressoNoEloAtual, percentualBarra,
    indiceEloAtual, eloSelecionadoAlcancado,
    modalAberto, setModalAberto,
    tiposTicketExibidos, recomendacoesExibidas,
  } = useTrilhaFuncionario();

  if (carregando) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Carregando trilha...</h1>
        </header>
      </div>
    );
  }

  if (erro || !gameficacao) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Trilha de {nomeExibicao}</h1>
        </header>
        <section className={`container-25op ${styles.eloContainer}`}>
          <p>{erro ?? 'Nenhum dado de gameficação encontrado para este funcionário.'}</p>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <header className='header-projetos'>
        <h1>
          {trilhaAtualInfo.titulo} de {nomeExibicao}
        </h1>
      </header>

      <div className={styles.trilhasBar}>
        {TRILHAS_FIXAS.map((trilha) => {
          const ativa = trilha.id === trilhaAtiva;
          return (
            <button
              key={trilha.id}
              type='button'
              onClick={() => setTrilhaAtiva(trilha.id)}
              className={`${styles.trilhaTabBtn} ${ativa ? styles.trilhaTabActive : ''}`}
            >
              {trilha.label}
            </button>
          );
        })}
      </div>

      <section className={`container-25op ${styles.eloContainer} panel-enter`}>
        <div className={styles.topRow}>
          <div className={styles.eloSummary}>
            <p className={styles.eloGreeting}>
              {nomeExibicao}, o elo atual em {trilhaAtualInfo.titulo} é:
            </p>

            <div className={styles.currentEloShowcase}>
              <img
                src={eloAtual.icone}
                alt={`Elo ${eloAtual.nome}`}
                className={styles.currentEloImg}
              />
              <span className={styles.eloBigName}>{eloAtual.nome}</span>
            </div>

            <p className={styles.eloNextHint}>
              {proximoElo ? (
                <>
                  <strong>{progressoNoEloAtual}% concluído</strong> rumo à divisão{' '}
                  <strong>{proximoElo.nome}</strong>.
                </>
              ) : (
                <strong>Elo máximo desta trilha alcançado!</strong>
              )}
            </p>
          </div>

          <aside className={styles.selectedRewardCard}>
            <div className={styles.selectedCardHeader}>
              <span className={styles.selectedTag}>Divisão {eloSelecionado.nome}</span>

              {eloSelecionadoAlcancado ? (
                <span className={styles.statusDoneText}>Divisão alcançada ✓</span>
              ) : (
                <span className={styles.statusLockedBadge}>Divisão bloqueada</span>
              )}
            </div>

            <div className={styles.selectedCardBody}>
              <h2 className={styles.selectedRewardTitle}>{recompensaSelecionada.titulo}</h2>
              <p className={styles.selectedRewardDesc}>
                {recompensaSelecionada.descricao}
              </p>
            </div>

            <div className={styles.selectedCardFooter}>
              <strong>Requisito:</strong>
              <span>{eloSelecionado.requisito}</span>
            </div>
          </aside>
        </div>

        <div className={styles.trackArea}>
          <div className={styles.trackHeaderRow}>
            <h2 className={styles.trackHeading}>
              Nível {trilhaAtualInfo.nivel} • {trilhaAtualInfo.experiencia} XP
              {trilhaAtualInfo.afinidadeMedia !== null
                ? ` • Afinidade ${trilhaAtualInfo.afinidadeMedia}%`
                : ''}
            </h2>

            <button
              type='button'
              onClick={() => setModalAberto(true)}
              className={styles.modalTriggerBtn}
            >
              Ver Progresso e Recomendações
            </button>
          </div>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.min(100, Math.max(0, percentualBarra))}%` }}
            />

            <div className={styles.milestonesOverlay} aria-hidden='true'>
              {DIVISOES.map((divisao, index) => {
                const alcancado = index <= indiceEloAtual;
                const atual = divisao.id === eloAtual.id;

                return (
                  <div key={divisao.id} className={styles.dotCell}>
                    <span
                      className={`${styles.milestoneIndicator} ${
                        atual
                          ? styles.dotCurrent
                          : alcancado
                          ? styles.dotUnlocked
                          : styles.dotLocked
                      }`}
                    >
                      {atual ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.currentPinIcon}
                        >
                          <path d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z' />
                        </svg>
                      ) : alcancado ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='3'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          className={styles.checkIcon}
                        >
                          <polyline points='20 6 9 17 4 12' />
                        </svg>
                      ) : (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.lockIcon}
                        >
                          <path d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' />
                        </svg>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.milestonesLabelsGrid}>
            {DIVISOES.map((divisao, index) => {
              const alcancado = index <= indiceEloAtual;
              const selecionado = divisao.id === eloSelecionado.id;

              return (
                <button
                  key={divisao.id}
                  type='button'
                  onClick={() => setEloSelecionadoId(divisao.id)}
                  className={`${styles.milestoneItem} ${
                    alcancado ? styles.itemUnlocked : styles.itemLocked
                  } ${selecionado ? styles.itemSelected : ''}`}
                >
                  <span className={styles.eloTierTitle}>{divisao.nome}</span>

                  <img
                    src={divisao.icone}
                    alt={divisao.nome}
                    className={styles.eloEmblemImg}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {modalAberto &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            role='dialog'
            aria-modal='true'
            aria-labelledby='titulo-modal-trilha'
            onClick={() => setModalAberto(false)}
          >
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <GraduationCap
                    size={24}
                    strokeWidth={2.2}
                    className={styles.modalHeaderIcon}
                    aria-hidden='true'
                  />
                  <h2 id='titulo-modal-trilha' className={styles.modalTitle}>
                    Detalhes da Trilha • {nomeExibicao}
                  </h2>
                </div>
                <button
                  type='button'
                  onClick={() => setModalAberto(false)}
                  className={styles.modalCloseBtn}
                  aria-label='Fechar modal'
                >
                  <X size={18} strokeWidth={2.4} aria-hidden='true' />
                </button>
              </div>

              <div className={styles.modalBody}>
                <section className={styles.modalSection}>
                  <h3 className={styles.modalSubtitle}>Progresso por Tipo de Ticket</h3>

                  {tiposTicketExibidos.length === 0 ? (
                    <p className={styles.modalEmptyText}>
                      Nenhum tipo de ticket com progresso registrado.
                    </p>
                  ) : (
                    <div className={styles.statsGrid}>
                      {tiposTicketExibidos.map((tipo) => (
                        <article key={tipo.tipoTicketId} className={styles.statCard}>
                          <h4 className={styles.statCardTitle}>{tipo.nomeTipoTicket}</h4>
                          <p className={styles.statMeta}>
                            Nível {tipo.nivelTipoTicket} • {tipo.experienciaTipoTicket} XP
                          </p>
                          <p className={styles.statMeta}>
                            Afinidade {tipo.afinidadeMedia}% • {tipo.numeroAtribuicoes}{' '}
                            atribuições
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </section>

                <section className={styles.modalSection}>
                  <h3 className={styles.modalSubtitle}>Recomendações da Trilha</h3>

                  {recomendacoesExibidas.length === 0 ? (
                    <p className={styles.modalEmptyText}>
                      Nenhuma recomendação pendente para esta trilha no momento.
                    </p>
                  ) : (
                    <div className={styles.recList}>
                      {recomendacoesExibidas.map((rec, index) => (
                        <article
                          key={`${rec.tipoTicketId}-${index}`}
                          className={styles.recCard}
                        >
                          <div className={styles.recHeader}>
                            <strong className={styles.recTitulo}>
                              {rec.nomeTipoTicket}
                            </strong>
                            <div className={styles.recBadges}>
                              <span className={styles.recBadge}>
                                Nível {rec.nivelAtual}
                              </span>
                              <span className={styles.recBadge}>
                                {rec.quantidadeTicketsRelacionados} ticket(s)
                              </span>
                              <span className={styles.recBadge}>
                                {rec.quantidadeProjetosRelacionados} projeto(s)
                              </span>
                              <span className={styles.recBadge}>
                                Demanda {rec.pontuacaoDemanda}
                              </span>
                            </div>
                          </div>

                          {rec.trilhas.length > 0 && (
                            <ul className={styles.recTrilhaList}>
                              {rec.trilhas.map((trilha) => (
                                <li
                                  key={trilha.trilhaTreinamentoId}
                                  className={styles.recTrilhaItem}
                                >
                                  <strong>{trilha.nomeTrilha}</strong> (Nível{' '}
                                  {trilha.nivel})
                                  {trilha.descricao ? ` — ${trilha.descricao}` : ''}
                                </li>
                              ))}
                            </ul>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
