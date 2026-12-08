'use client';

import styles from './to-do.module.css';
import Ticket, { PrioridadeTicket, StatusTicket } from '@/src/components/ui/ticket/ticket';
import { CustomDatePicker } from '@/src/components/ui/date/CustomDatePicker';
import CustomSelect from '@/src/components/ui/select/CustomSelect';
import { ApiStatusState } from '@/src/components/ui/api-status/ApiStatusState';
import { createPortal } from 'react-dom';
import { ArrowLeftRight, CircleCheck, ClipboardList, LoaderCircle, Pencil, Plus, X } from 'lucide-react';
import { FiltroVisual, useToDo } from '@/src/hooks/to-doHooks/useTo-do';

export default function ToDoPage() {
  const {
    OPCOES_FILTRO, ICONES_COLUNA, TIPO_TICKET_PADRAO_ID,
    obterIdProjeto, obterNomeProjeto, chaveHojeLocal, classePrazo,
    filtro, setFiltro, colunaEmFoco, setColunaEmFoco, ticketsApi,
    projetoAtualId, carregandoTela, avisoTela, erroTickets,
    ticketEditandoId, nomeEditando, setNomeEditando,
    descricaoEditando, setDescricaoEditando,
    prioridadeEditando, setPrioridadeEditando,
    statusEditando, setStatusEditando,
    projetoEditandoId, setProjetoEditandoId,
    prazoEditando, setPrazoEditando,
    responsavelEditandoId, setResponsavelEditandoId,
    tipoEditandoId, setTipoEditandoId, salvandoEdicao,
    confirmandoDeleteId, criandoStatus,
    novoTitulo, setNovoTitulo, novaDescricao, setNovaDescricao,
    novaPrioridade, setNovaPrioridade, novoPrazo, setNovoPrazo,
    novoTipoId, setNovoTipoId, novoResponsavelId, setNovoResponsavelId,
    salvandoNovo, ticketTransferindoId, destinoTransferenciaId,
    setDestinoTransferenciaId, motivoTransferencia, setMotivoTransferencia,
    salvandoTransferencia, ehTechLead, tiposTicket,
    membrosDoProjeto,
    selecionarProjeto, atualizarStatusTicket, iniciarArrasto, permitirSoltar,
    soltarNaColuna, alternarPrioridade, iniciarEdicaoTicket,
    cancelarEdicaoTicket, salvarEdicaoTicket, excluirTicket,
    abrirTransferencia, cancelarTransferencia, enviarTransferencia,
    decidirTransferencia, podeTransferirTicket, voltarTicket,
    abrirCriacaoTicket, cancelarCriacaoTicket, criarTicketNoProjeto,
    listarPorStatus, nomeProjeto,
    ticketTransferindo, candidatosTransferencia, colunas,
    opcoesProjeto, projetos
  } = useToDo();

  return (
    <>
      <header className="header-projetos">
        <h1>To-Do List</h1>
      </header>

      <div className={styles.projectBar}>
        <h2>{nomeProjeto ?? 'Nenhum projeto atribuído'}</h2>

        <div className={styles.projectActions}>
          <div className={styles.filtroSelect}>
            <CustomSelect
              name="filtroToDo"
              options={OPCOES_FILTRO}
              value={filtro}
              onChange={(valor) => setFiltro(valor as FiltroVisual)}
              placeholder="Filtro"
              dropdownTitle="Filtrar tickets"
            />
          </div>

          <div className={styles.projetoSelect}>
            <CustomSelect
              name="projetoToDo"
              options={opcoesProjeto}
              value={projetoAtualId ?? ""}
              onChange={selecionarProjeto}
              placeholder="Trocar Projeto"
              dropdownTitle="Trocar Projeto"
            />
          </div>
        </div>
      </div>

      {avisoTela && <p role="alert" className={styles.avisoTela}>{avisoTela}</p>}
      {erroTickets && <p role="alert" className={styles.avisoTela}>{erroTickets}</p>}

      {criandoStatus &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={criarTicketNoProjeto} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <ClipboardList size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>Novo Ticket · {criandoStatus}</h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarCriacaoTicket}
                  aria-label="Fechar modal de criação"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
                  <input
                    type="text"
                    className={styles.inputEdicao}
                    value={novoTitulo}
                    onChange={(e) => setNovoTitulo(e.target.value)}
                    placeholder="Título do ticket"
                    autoFocus
                  />

                  <textarea
                    className={styles.textareaEdicao}
                    value={novaDescricao}
                    onChange={(e) => setNovaDescricao(e.target.value)}
                    placeholder="Descrição (opcional, até 500 caracteres)"
                    maxLength={500}
                    rows={3}
                  />

                  <select
                    className={styles.selectEdicao}
                    value={novaPrioridade}
                    onChange={(e) => setNovaPrioridade(e.target.value as PrioridadeTicket)}
                    aria-label="Prioridade do ticket"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>

                  <select
                    className={styles.selectEdicao}
                    value={novoTipoId}
                    onChange={(e) => setNovoTipoId(Number(e.target.value))}
                    aria-label="Tipo do ticket"
                  >
                    {tiposTicket.length === 0 && (
                      <option value={TIPO_TICKET_PADRAO_ID}>Tipo padrão</option>
                    )}
                    {tiposTicket.map((tipo) => (
                      <option key={tipo.tipoTicketId} value={tipo.tipoTicketId}>
                        {tipo.nomeTipoTicket}
                      </option>
                    ))}
                  </select>

                  <select
                    className={styles.selectEdicao}
                    value={novoResponsavelId}
                    onChange={(e) => setNovoResponsavelId(e.target.value)}
                    aria-label="Responsável do ticket"
                  >
                    <option value="">Sem responsável</option>
                    {membrosDoProjeto.map((membro) => (
                      <option key={membro.id} value={membro.id}>
                        {membro.nome}
                      </option>
                    ))}
                  </select>

                  <div className={styles.campoDataEdicao}>
                    <CustomDatePicker
                      value={novoPrazo}
                      onChange={setNovoPrazo}
                      minDate={chaveHojeLocal()}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className="button-todo"
                  onClick={cancelarCriacaoTicket}
                  disabled={salvandoNovo}
                >
                  Cancelar
                </button>

                <button type="submit" className="big-button" disabled={salvandoNovo}>
                  <span>{salvandoNovo ? 'Criando...' : 'Criar'}</span>
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {ticketEditandoId &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={salvarEdicaoTicket} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <Pencil size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>Editar Ticket · #{ticketEditandoId}</h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarEdicaoTicket}
                  aria-label="Fechar modal de edição"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
            <input
              type="text"
              className={styles.inputEdicao}
              value={nomeEditando}
              onChange={(e) => setNomeEditando(e.target.value)}
              placeholder="Título do ticket"
            />

            <textarea
              className={styles.textareaEdicao}
              value={descricaoEditando}
              onChange={(e) => setDescricaoEditando(e.target.value)}
              placeholder="Descrição (opcional, até 500 caracteres)"
              maxLength={500}
              rows={2}
            />

            <select
              className={styles.selectEdicao}
              value={statusEditando}
              onChange={(e) => setStatusEditando(e.target.value as StatusTicket)}
            >
              <option value="Pendentes">Pendentes</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Concluídos">Concluídos</option>
              {ticketEditandoId && ticketsApi[ticketEditandoId]?.transferenciaParaUsuarioId && (
                <option value="Transferência">Transferência</option>
              )}
            </select>

            <select
              className={styles.selectEdicao}
              value={prioridadeEditando}
              onChange={(e) => setPrioridadeEditando(e.target.value as PrioridadeTicket)}
            >
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>

            <select
              className={styles.selectEdicao}
              value={tipoEditandoId}
              onChange={(e) => setTipoEditandoId(Number(e.target.value))}
              aria-label="Tipo do ticket"
            >
              {!tiposTicket.some((tipo) => tipo.tipoTicketId === tipoEditandoId) && (
                <option value={tipoEditandoId}>
                  {ticketsApi[ticketEditandoId]?.nomeTipoTicket ?? `Tipo ${tipoEditandoId}`}
                </option>
              )}
              {tiposTicket.map((tipo) => (
                <option key={tipo.tipoTicketId} value={tipo.tipoTicketId}>
                  {tipo.nomeTipoTicket}
                </option>
              ))}
            </select>

            <select
              className={styles.selectEdicao}
              value={responsavelEditandoId}
              onChange={(e) => setResponsavelEditandoId(e.target.value)}
              aria-label="Responsável do ticket"
            >
              <option value="">Sem responsável</option>
              {membrosDoProjeto.map((membro) => (
                <option key={membro.id} value={membro.id}>
                  {membro.nome}
                </option>
              ))}
              {responsavelEditandoId &&
                !membrosDoProjeto.some((membro) => membro.id === responsavelEditandoId) && (
                  <option value={responsavelEditandoId}>
                    {ticketsApi[ticketEditandoId]?.nomeUsuarioResponsavel ?? responsavelEditandoId}
                  </option>
                )}
            </select>

            <div className={styles.campoDataEdicao}>
              <CustomDatePicker
                value={prazoEditando}
                onChange={setPrazoEditando}
              />
            </div>

            <select
              className={styles.selectEdicao}
              value={projetoEditandoId}
              onChange={(e) => setProjetoEditandoId(e.target.value)}
            >
              {projetos.map((proj) => {
                const idProj = obterIdProjeto(proj);
                return (
                  <option key={idProj} value={idProj}>
                    {obterNomeProjeto(proj)}
                  </option>
                );
              })}
            </select>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => excluirTicket(ticketEditandoId)}
                  className={`${styles.btnDelete} ${
                    confirmandoDeleteId === ticketEditandoId ? styles.btnDeleteConfirmar : ''
                  }`}
                >
                  {confirmandoDeleteId === ticketEditandoId ? 'Confirmar Excluir' : 'Excluir'}
                </button>

                <button
                  type="button"
                  className="button-todo"
                  onClick={cancelarEdicaoTicket}
                  disabled={salvandoEdicao}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="big-button"
                  disabled={salvandoEdicao}
                >
                  <span>{salvandoEdicao ? 'Salvando...' : 'Salvar'}</span>
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {ticketTransferindoId &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={enviarTransferencia} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <ArrowLeftRight size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>
                    Pedir Transferência · #{ticketTransferindoId}
                    {ticketTransferindo?.nomeUsuarioResponsavel
                      ? ` · de ${ticketTransferindo.nomeUsuarioResponsavel}`
                      : ''}
                  </h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarTransferencia}
                  aria-label="Fechar modal de transferência"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
            <select
              className={styles.selectEdicao}
              value={destinoTransferenciaId}
              onChange={(e) => setDestinoTransferenciaId(e.target.value)}
              aria-label="Novo responsável"
            >
              <option value="">Escolha o novo responsável</option>
              {candidatosTransferencia.map((membro) => (
                <option key={membro.id} value={membro.id}>
                  {membro.nome}
                </option>
              ))}
            </select>

            <input
              type="text"
              className={styles.inputEdicao}
              value={motivoTransferencia}
              onChange={(e) => setMotivoTransferencia(e.target.value)}
              placeholder="Motivo da transferência (opcional)"
              maxLength={255}
            />
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className="button-todo"
                  onClick={cancelarTransferencia}
                  disabled={salvandoTransferencia}
                >
                  Cancelar
                </button>

                <button type="submit" className="big-button" disabled={salvandoTransferencia}>
                  <span>{salvandoTransferencia ? 'Enviando...' : 'Pedir Transferência'}</span>
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {carregandoTela ? (
        <ApiStatusState loading loadingText="Carregando tickets" />
      ) : (
      <section className={styles.board}>
        {colunas.map((coluna) => {
          const estaDestacada = colunaEmFoco === coluna.titulo;
          const ticketsDaColuna = listarPorStatus(coluna.titulo);

          return (
            <div
              key={coluna.titulo}
              className={`container-25op ${styles.columnCard} ${estaDestacada ? styles.columnDragOver : ''}`}
              onDragOver={(e) => permitirSoltar(e, coluna.titulo)}
              onDragLeave={() => setColunaEmFoco(null)}
              onDrop={() => soltarNaColuna(coluna.titulo)}
            >
              <div className={styles.colunaHeader}>
                <div className={styles.colunaTitulo}>
                  {ICONES_COLUNA[coluna.titulo]}
                  <h3>{coluna.titulo}</h3>
                  <span className={styles.colunaBadge}>{ticketsDaColuna.length}</span>
                </div>

                {coluna.titulo !== 'Transferência' && (
                  <button
                    type="button"
                    className={styles.btnAddHeader}
                    onClick={() => abrirCriacaoTicket(coluna.titulo)}
                    title={`Adicionar ticket em ${coluna.titulo}`}
                    aria-label={`Adicionar ticket em ${coluna.titulo}`}
                  >
                    <Plus size={15} strokeWidth={2.6} />
                    <span>Ticket</span>
                  </button>
                )}
              </div>

              <div className={styles.cardsList}>
                {ticketsDaColuna.map((ticket) => (
                  <div key={ticket.id} className={styles.cardWrapper}>
                    {ticket.rotuloPrazo && (
                      <div className={`${styles.cardPrazoBar} ${classePrazo(ticket.situacaoPrazo)}`}>
                        <span>{ticket.rotuloPrazo}</span>
                      </div>
                    )}
                    <Ticket
                      {...ticket}
                      podeTransferir={
                        (coluna.titulo === 'Pendentes' || coluna.titulo === 'Em Andamento') &&
                        podeTransferirTicket(ticket.id)
                      }
                      aoTransferir={() => abrirTransferencia(ticket.id)}
                      podeDecidirTransferencia={ehTechLead && coluna.titulo === 'Transferência'}
                      aoAprovarTransferencia={() => decidirTransferencia(ticket.id, true)}
                      aoRecusarTransferencia={() => decidirTransferencia(ticket.id, false)}
                      aoIniciarArrasto={() => iniciarArrasto(ticket.id)}
                      aoVoltar={
                        coluna.titulo !== 'Pendentes'
                          ? () => voltarTicket(ticket.id)
                          : undefined
                      }
                      aoMudarPrioridade={() => alternarPrioridade(ticket.id)}
                    />
                    <div className={styles.cardAcoes}>
                      <button
                        type="button"
                        className={styles.btnMiniAcao}
                        onClick={() => iniciarEdicaoTicket(ticket.id)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className={`${styles.btnMiniAcao} ${styles.btnMiniDelete} ${
                          confirmandoDeleteId === ticket.id ? styles.btnDeleteConfirmar : ''
                        }`}
                        onClick={() => excluirTicket(ticket.id)}
                      >
                        {confirmandoDeleteId === ticket.id ? 'Confirmar?' : 'Excluir'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
      )}
    </>
  );
}
