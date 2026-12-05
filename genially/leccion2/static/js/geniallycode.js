/**
 *
 * This is a local copy of the geniallyCode.js script that allows
 * communication between the Genially and the iframe.
 *
 * If any changes are made to this file, it should be
 * manually re-uploaded to https://static.genially.com/geniallycode.js
 *
 */
(() => {
  /**
   * Copied by hand from `ui/src/constants/PresentationRecordingWidgetMessages.ts`, which is where
   * this protocol is defined. This file ships as a plain script with no bundler and cannot import
   * anything, so every literal below has to match that file character for character.
   * `ui/src/constants/__test__/PresentationRecordingWidgetProtocolCopy.spec.ts` checks that it does.
   */
  const RECORDING_PROTOCOL_VERSION = 1;
  const RECORDING_ARM = 'PRESENTATION_RECORDING_WIDGET_ARM';
  const RECORDING_PAUSE = 'PRESENTATION_RECORDING_WIDGET_PAUSE';
  const RECORDING_RESUME = 'PRESENTATION_RECORDING_WIDGET_RESUME';
  const RECORDING_STOP = 'PRESENTATION_RECORDING_WIDGET_STOP';
  const RECORDING_CLIP_EVENTS = 'PRESENTATION_RECORDING_WIDGET_CLIP_EVENTS';

  /**
   * Resolved against this script's own URL instead of written out whole, so the bundle is always
   * fetched from wherever this file was served from. The path after the origin is deliberately
   * the same everywhere for that to work.
   */
  const RECORDER_BUNDLE_PATH = 'vendor/rrweb-record-2.1.1.min.js';

  /**
   * Copied by hand from `packages/view-scripts/src/genially/geniallyCode/widgetAudioMessages.ts`.
   * This file cannot import it, and no test checks that the two files still agree.
   */
  const WIDGET_AUDIO_PRESENCE = 'audioPresence';
  const WIDGET_AUDIO_MUTE_STATE = 'audioMuteState';

  const WIDGET_LASER_ACTIVE = 'laserActive';
  const WIDGET_LASER_POINTER = 'laserPointer';
  const WIDGET_LASER_RELAY_READY = 'laserRelayReady';

  /**
   * The retry control the code generator tags, and the `<html>` attribute that hides every one of
   * them at once. The generator is told to put the tag on the element whose disappearance leaves
   * no orphans, so hiding is a single CSS rule and never a DOM edit: a widget document is user
   * code and the host must not restructure it.
   */
  const RETRY_CONTROL_ATTRIBUTE = 'data-genially-retry';
  const RETRY_HIDDEN_ATTRIBUTE = 'data-genially-retry-hidden';

  const BANK_QUESTIONS_CONFIG_KEY = 'geniallyBankQuestions';
  const BANK_RESULT_MAX_LINES = 50;
  const BANK_RESULT_MAX_LINE_LENGTH = 200;
  const BANK_NO_ANSWER_TEXT = '—';
  const BANK_BLANK_IN_STATEMENT = '___';
  const BANK_FILL_IN_THE_BLANKS_STATEMENT_MAX_LENGTH = 60;
  const BANK_SHORTENED_STATEMENT_ELLIPSIS = '…';

  const BankLineMark = Object.freeze({
    Right: '✓ ',
    Wrong: '✗ ',
  });

  const BANK_LINE_MARK_LENGTH = BankLineMark.Right.length;
  const BANK_ANSWER_LINE_MAX_LENGTH = BANK_RESULT_MAX_LINE_LENGTH - BANK_LINE_MARK_LENGTH;
  const BANK_ANSWER_SEPARATOR = ' → ';
  const BANK_LINE_STATEMENT_MIN_LENGTH = 20;

  const BankQuestionType = Object.freeze({
    SingleChoice: 'QUIZ_SINGLE_CHOICE_ACTIVITY',
    MultipleChoice: 'QUIZ_MULTIPLE_CHOICE_ACTIVITY',
    TrueFalse: 'TRUE_FALSE_ACTIVITY',
    Sort: 'SORT_ACTIVITY',
    FillInTheBlanks: 'FILL_IN_THE_BLANKS_ACTIVITY',
    ShortAnswer: 'SHORT_ANSWER_ACTIVITY',
  });

  const BankOutcome = Object.freeze({
    Passed: 'passed',
    Failed: 'failed',
    Unknown: 'unknown',
  });

  const BankRoundAction = Object.freeze({
    [BankOutcome.Passed]: 'onCompletedAction',
    [BankOutcome.Failed]: 'onFailAction',
    [BankOutcome.Unknown]: 'onCompletedAction',
  });

  const TRUE_OPTION_ID = 0;
  const FALSE_OPTION_ID = 1;

  const isRecord = value => typeof value === 'object' && value !== null;

  const shuffled = items => {
    const copy = [...items];

    for (let index = copy.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }

    return copy;
  };

  const readInTheSameOrder = (options, otherOptions) =>
    options.every((option, position) => option.text === otherOptions[position].text);

  const shuffledAwayFrom = solvedOptions => {
    const candidate = shuffled(solvedOptions);

    return readInTheSameOrder(candidate, solvedOptions)
      ? [...candidate.slice(1), ...candidate.slice(0, 1)]
      : candidate;
  };

  const DIACRITICS_BUT_THE_TILDE_OF_N =
    /(?<![nN])[\u0300-\u036f]|(?<=[nN])[\u0300-\u0302\u0304-\u036f]/g;

  const normalizeBankText = text =>
    String(text ?? '')
      .normalize('NFD')
      .replace(DIACRITICS_BUT_THE_TILDE_OF_N, '')
      .normalize('NFC')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  const bankAnswersOf = question =>
    Array.isArray(question?.answers) ? question.answers : [];

  const bankBlanksOf = question =>
    (Array.isArray(question?.segments) ? question.segments : []).filter(
      segment => segment?.type === 'blank',
    );

  const bankOptionTextsOf = question =>
    question?.type === BankQuestionType.FillInTheBlanks
      ? bankBlanksOf(question).map(blank => blank.answer)
      : bankAnswersOf(question).map(answer => answer?.text);

  const toBankOptions = question =>
    bankOptionTextsOf(question).map((text, id) => ({ id, text: String(text ?? '') }));

  const solvedSortOptionsOf = question => {
    const answers = bankAnswersOf(question);

    return toBankOptions(question).sort(
      (option, otherOption) =>
        answers[option.id].correctOrder - answers[otherOption.id].correctOrder,
    );
  };

  const buildBankAnswerOptions = question => {
    switch (question.type) {
      case BankQuestionType.SingleChoice:
      case BankQuestionType.MultipleChoice:
        return shuffled(toBankOptions(question));
      case BankQuestionType.TrueFalse:
        return toBankOptions(question);
      case BankQuestionType.Sort:
        return shuffledAwayFrom(solvedSortOptionsOf(question));
      case BankQuestionType.FillInTheBlanks:
        return shuffledAwayFrom(toBankOptions(question));
      default:
        return [];
    }
  };

  const responseOptionIdsOf = response =>
    Array.isArray(response?.optionIds) ? response.optionIds : [];

  const responseTextsOf = (question, response) => {
    if (Array.isArray(response?.texts)) {
      return response.texts.map(text => String(text ?? ''));
    }

    const optionTexts = bankOptionTextsOf(question);

    return responseOptionIdsOf(response).map(id => String(optionTexts[id] ?? ''));
  };

  const isMultipleChoiceRight = (question, optionIds) => {
    const correctIds = bankAnswersOf(question).flatMap((answer, id) =>
      answer?.isCorrect === true ? [id] : [],
    );

    return (
      new Set(optionIds).size === correctIds.length &&
      optionIds.length === correctIds.length &&
      correctIds.every(id => optionIds.includes(id))
    );
  };

  const isSortRight = (question, response) => {
    const solvedOptions = solvedSortOptionsOf(question);
    const givenTexts = responseTextsOf(question, response);

    return (
      solvedOptions.length > 0 &&
      givenTexts.length === solvedOptions.length &&
      solvedOptions.every((option, position) => option.text === givenTexts[position])
    );
  };

  const areBlanksRight = (question, response) => {
    const blanks = bankBlanksOf(question);
    const givenTexts = responseTextsOf(question, response);

    return (
      blanks.length > 0 &&
      blanks.every(
        (blank, position) =>
          normalizeBankText(givenTexts[position]) === normalizeBankText(blank.answer),
      )
    );
  };

  const isShortAnswerRight = (question, response) => {
    const [typedText] = responseTextsOf(question, response);

    return (
      typedText !== undefined &&
      bankAnswersOf(question).some(
        answer => normalizeBankText(answer?.text) === normalizeBankText(typedText),
      )
    );
  };

  const isBankResponseRight = (question, response) => {
    if (!isRecord(question) || !isRecord(response)) {
      return false;
    }

    const optionIds = responseOptionIdsOf(response);
    const [onlyOptionId] = optionIds;

    switch (question.type) {
      case BankQuestionType.SingleChoice:
        return (
          optionIds.length === 1 &&
          bankAnswersOf(question)[onlyOptionId]?.isCorrect === true
        );
      case BankQuestionType.MultipleChoice:
        return isMultipleChoiceRight(question, optionIds);
      case BankQuestionType.TrueFalse:
        return (
          optionIds.length === 1 &&
          [TRUE_OPTION_ID, FALSE_OPTION_ID].includes(onlyOptionId) &&
          (onlyOptionId === TRUE_OPTION_ID) === question.isCorrect
        );
      case BankQuestionType.Sort:
        return isSortRight(question, response);
      case BankQuestionType.FillInTheBlanks:
        return areBlanksRight(question, response);
      case BankQuestionType.ShortAnswer:
        return isShortAnswerRight(question, response);
      default:
        return false;
    }
  };

  const toPlayedResults = results =>
    Array.isArray(results)
      ? results.filter(result => isRecord(result) && isRecord(result.question))
      : [];

  const bankStatementOf = question => {
    const statement = String(question.question ?? '').trim();

    if (statement !== '' || !Array.isArray(question.segments)) {
      return statement;
    }

    return question.segments
      .map(segment =>
        segment?.type === 'blank' ? BANK_BLANK_IN_STATEMENT : String(segment?.text ?? ''),
      )
      .join('')
      .trim();
  };

  const shortenedAtAWord = (text, maxLength) => {
    if (text.length <= maxLength) {
      return text;
    }

    const cut = text.slice(0, maxLength - BANK_SHORTENED_STATEMENT_ELLIPSIS.length);
    const isCutBetweenWords = /\s/.test(text[cut.length]);
    const lastSpace = cut.lastIndexOf(' ');
    const wholeWords =
      isCutBetweenWords || lastSpace <= 0 ? cut : cut.slice(0, lastSpace);

    return `${wholeWords.trimEnd()}${BANK_SHORTENED_STATEMENT_ELLIPSIS}`;
  };

  const bankStatementMaxLengthOf = question =>
    question.type === BankQuestionType.FillInTheBlanks
      ? BANK_FILL_IN_THE_BLANKS_STATEMENT_MAX_LENGTH
      : BANK_ANSWER_LINE_MAX_LENGTH;

  const bankLineStatementOf = (question, answerText) => {
    const roomLeftByTheAnswer =
      BANK_ANSWER_LINE_MAX_LENGTH - BANK_ANSWER_SEPARATOR.length - answerText.length;

    return shortenedAtAWord(
      bankStatementOf(question),
      Math.min(
        bankStatementMaxLengthOf(question),
        Math.max(BANK_LINE_STATEMENT_MIN_LENGTH, roomLeftByTheAnswer),
      ),
    );
  };

  const bankAnswerTextOf = (question, response) => {
    const texts = responseTextsOf(question, response);

    return texts.every(text => text.trim() === '')
      ? BANK_NO_ANSWER_TEXT
      : texts.join(', ');
  };

  const bankAnswerLineTextOf = (question, response) => {
    const answerText = bankAnswerTextOf(question, response);

    return `${bankLineStatementOf(question, answerText)}${BANK_ANSWER_SEPARATOR}${answerText}`;
  };

  const toBankAnswerLine = ({ question, response, isRight }) => ({
    text: bankAnswerLineTextOf(question, response).slice(0, BANK_ANSWER_LINE_MAX_LENGTH),
    isRight: isRight === true,
  });

  const toBankSummaryLines = summary =>
    (Array.isArray(summary) ? summary : [])
      .filter(text => typeof text === 'string' && text.trim() !== '')
      .map(text => ({ text: text.slice(0, BANK_RESULT_MAX_LINE_LENGTH), isRight: null }));

  const toBankDetailValue = ({ text, isRight }) => {
    if (isRight === null) {
      return text;
    }

    return `${isRight ? BankLineMark.Right : BankLineMark.Wrong}${text}`;
  };

  const fromBankDetailValue = value => {
    if (value.startsWith(BankLineMark.Right)) {
      return { text: value.slice(BANK_LINE_MARK_LENGTH), isRight: true };
    }

    if (value.startsWith(BankLineMark.Wrong)) {
      return { text: value.slice(BANK_LINE_MARK_LENGTH), isRight: false };
    }

    return { text: value, isRight: null };
  };

  const toSavedBankResult = ({ question, isRight, response }) => ({
    id: question.id,
    type: question.type,
    isRight: isRight === true,
    response: response ?? null,
  });

  const isSavedBankResponseValid = (question, response) => {
    if (response === null || response === undefined) {
      return true;
    }

    if (Array.isArray(response.texts)) {
      return response.texts.every(text => typeof text === 'string');
    }

    const optionCount = bankOptionTextsOf(question).length;

    return (
      Array.isArray(response.optionIds) &&
      response.optionIds.every(
        id => id === null || (Number.isInteger(id) && id >= 0 && id < optionCount),
      )
    );
  };

  const toRestoredBankResult = (question, saved) =>
    isRecord(saved) &&
    saved.id === question.id &&
    saved.type === question.type &&
    typeof saved.isRight === 'boolean' &&
    isSavedBankResponseValid(question, saved.response)
      ? { question, isRight: saved.isRight, response: saved.response ?? null }
      : null;

  const toBankOutcome = isCorrect => {
    if (typeof isCorrect !== 'boolean') {
      return BankOutcome.Unknown;
    }

    return isCorrect ? BankOutcome.Passed : BankOutcome.Failed;
  };

  const toBankScore = score =>
    Number.isFinite(score?.value) && Number.isFinite(score?.max)
      ? { value: score.value, max: score.max }
      : null;

  const toBankDetailLines = detail =>
    detail?.type === 'stringList' && Array.isArray(detail.value)
      ? detail.value.filter(line => typeof line === 'string').map(fromBankDetailValue)
      : [];

  const toRestoredBankStart = (start, questionCount) =>
    Number.isInteger(start) && start >= 0 && start < questionCount ? start : 0;

  const toQuestionsPerRound = (wanted, questionCount) =>
    Number.isInteger(wanted) && wanted > 0
      ? Math.min(wanted, questionCount)
      : questionCount;

  const followRoundRule = (rule, results, fallback) => {
    if (typeof rule !== 'function') {
      return fallback;
    }

    try {
      return rule(results);
    } catch {
      return fallback;
    }
  };

  const copyOfBankResult = result => JSON.parse(JSON.stringify(result));

  const isTextList = value =>
    Array.isArray(value) && value.every(text => typeof text === 'string');

  const hasSavedRoundStarted = savedState =>
    isRecord(savedState?.extras) || savedState?.isOver === true;

  const summaryTextsOf = result =>
    result.lines.filter(line => line.isRight === null).map(line => line.text);

  const toRoundResultEntry = ({ question, response, isRight }) => ({
    question,
    response,
    isRight,
  });

  class GeniallyBank {
    constructor(sdk) {
      this._sdk = sdk;
      this._previousResultCallbacks = [];
      this._notifiedPreviousResult = JSON.stringify(null);
      this._load(undefined, undefined);
    }

    _load(receivedQuestions, stateConfig) {
      this._questions = Array.isArray(receivedQuestions)
        ? receivedQuestions.filter(isRecord)
        : [];
      this._position = 0;
      this._hasMoved = false;
      this._answerOptions = new WeakMap();
      this._persistsProgress = stateConfig?.persist === true;
      this._round = null;
    }

    getQuestion() {
      return this._questions[this._position] ?? null;
    }

    _moveOn() {
      this._position = (this._position + 1) % this._questions.length;
      this._hasMoved = true;
    }

    getQuestionCount() {
      return this._questions.length;
    }

    getAnswerOptions(question) {
      if (!isRecord(question)) {
        return [];
      }

      if (!this._answerOptions.has(question)) {
        this._answerOptions.set(question, buildBankAnswerOptions(question));
      }

      return this._answerOptions.get(question).map(option => ({ ...option }));
    }

    _isRight(question, response) {
      return isBankResponseRight(question, response);
    }

    normalizeText(text) {
      return normalizeBankText(text);
    }

    _resultOf(results, options) {
      const playedResults = toPlayedResults(results);
      const rightCount = playedResults.filter(result => result.isRight === true).length;
      const unreachedCount = Math.max(0, options?.unreachedCount ?? 0);
      const questionCount = playedResults.length + unreachedCount;
      const hasPassed =
        typeof options?.passed === 'boolean'
          ? options.passed
          : questionCount > 0 && rightCount === questionCount;

      const lines = [
        ...toBankSummaryLines(options?.summary),
        ...playedResults.map(toBankAnswerLine),
      ].slice(0, BANK_RESULT_MAX_LINES);

      return {
        outcome: hasPassed ? BankOutcome.Passed : BankOutcome.Failed,
        score: questionCount > 0 ? { value: rightCount, max: questionCount } : null,
        lines,
        detail: { type: 'stringList', value: lines.map(toBankDetailValue) },
      };
    }

    startRound(rules) {
      const previousRound = this._round;

      this._round = {
        rules: {
          endsEarly: rules?.endsEarly,
          passed: rules?.passed,
          summary: rules?.summary,
        },
        size: toQuestionsPerRound(rules?.questionsPerRound, this._questions.length),
        start: this._position,
        results: [],
        isOver: false,
        result: null,
        extras: null,
      };

      if (previousRound && (previousRound.results.length > 0 || previousRound.isOver)) {
        this._saveProgress();
      }
    }

    answer(response, decided) {
      const round = this._round;
      const question = this.getQuestion();

      if (!round || round.isOver || !question || this.previousResult() !== null) {
        return null;
      }

      const result = {
        question,
        response: response ?? null,
        isRight:
          typeof decided?.isRight === 'boolean'
            ? decided.isRight
            : this._isRight(question, response),
      };

      round.results.push(result);
      this._moveOn();

      const endsEarly =
        followRoundRule(round.rules.endsEarly, this.getRoundResults(), false) === true;

      if (round.results.length >= round.size || endsEarly) {
        this._finishRound(round);
      }

      this._saveProgress();

      return toRoundResultEntry(result);
    }

    finishRound() {
      const round = this._round;

      if (
        !round ||
        round.isOver ||
        this._questions.length === 0 ||
        this.previousResult() !== null
      ) {
        return null;
      }

      this._finishRound(round);
      this._saveProgress();

      return this.getRoundResult();
    }

    isRoundOver() {
      return this._round?.isOver === true;
    }

    getRoundResults() {
      return (this._round?.results ?? []).map(toRoundResultEntry);
    }

    getRoundProgress() {
      return {
        answered: this._round?.results.length ?? 0,
        total: this._round?.size ?? 0,
      };
    }

    getRoundResult() {
      const round = this._round;

      if (!round) {
        return this._resultOfRound({ rules: {}, results: [] });
      }

      if (!round.isOver) {
        return this._resultOfRound(round);
      }

      round.result = round.result ?? this._resultOfRound(round);

      return copyOfBankResult(round.result);
    }

    saveExtras(extras) {
      if (!this._round) {
        return;
      }

      this._round.extras = isRecord(extras) ? copyOfBankResult(extras) : null;
      this._saveProgress();
    }

    _resultOfRound(round) {
      const results = round.results.map(toRoundResultEntry);
      const unreachedResults = round.isOver ? this._unreachedResultsOf(round) : [];
      const result = this._resultOf(results, {
        passed: followRoundRule(
          round.rules.passed,
          [...results, ...unreachedResults],
          undefined,
        ),
        summary:
          round.restoredSummary ?? followRoundRule(round.rules.summary, results, []),
        unreachedCount: unreachedResults.length,
      });

      return this._sdk.tracking.isScoreable === false
        ? { ...result, outcome: BankOutcome.Unknown }
        : result;
    }

    _unreachedResultsOf(round) {
      const questionCount = this._questions.length;
      const firstUnreached = round.start + round.results.length;

      return Array.from(
        { length: Math.max(0, round.size - round.results.length) },
        (_, offset) => ({
          question: this._questions[(firstUnreached + offset) % questionCount],
          response: null,
          isRight: false,
        }),
      );
    }

    _finishRound(round) {
      round.isOver = true;
      round.result = this._resultOfRound(round);
      this._fireRoundResult(round.result);
      this._runRoundAction(round.result.outcome);
    }

    _fireRoundResult({ outcome, score, detail }) {
      if (!this._sdk.canTrack()) {
        return;
      }

      this._sdk.fireInteractivity({
        type: 'tracking',
        ...(this._sdk.tracking.isScoreable === true
          ? { success: outcome === BankOutcome.Passed }
          : {}),
        ...(this._sdk.tracking.isScoreable === true && score ? { score } : {}),
        ...(detail.value.length > 0 ? { detail } : {}),
      });
    }

    _runRoundAction(outcome) {
      const action = this._sdk.config?.[BankRoundAction[outcome]];

      if (action) {
        this._sdk.runAction(action);
      }
    }

    previousResult() {
      const { isTrackable, isScoreable, trackingState } = this._sdk.tracking;

      if (!isTrackable || isScoreable !== true || trackingState?.canAnswer !== false) {
        return null;
      }

      const previousAnswer = trackingState.previousAnswer;

      return {
        outcome: toBankOutcome(previousAnswer?.isCorrect),
        score: toBankScore(previousAnswer?.score),
        lines: toBankDetailLines(previousAnswer?.detail),
      };
    }

    onPreviousResult(callback) {
      this._previousResultCallbacks.push(callback);

      queueMicrotask(() => {
        const previousResult = this.previousResult();
        this._notifiedPreviousResult = JSON.stringify(previousResult);
        callback(previousResult);
      });
    }

    _notifyPreviousResult() {
      const previousResult = JSON.stringify(this.previousResult());

      if (previousResult === this._notifiedPreviousResult) {
        return;
      }

      this._notifiedPreviousResult = previousResult;
      this._previousResultCallbacks.forEach(callback => {
        callback(this.previousResult());
      });
    }

    _saveProgress() {
      if (!this._persistsProgress || !this._round) {
        return;
      }

      const { start, results, isOver, extras, result } = this._round;
      const summary = isOver && result ? summaryTextsOf(result) : [];

      this._sdk.setState({
        start,
        results: results.map(toSavedBankResult),
        isOver,
        ...(extras ? { extras } : {}),
        ...(summary.length > 0 ? { summary } : {}),
      });
    }

    restoreProgress() {
      if (!this._persistsProgress) {
        return Promise.resolve(null);
      }

      return this._sdk.getState().then(savedState => {
        const round = this._round;

        if (
          !round ||
          this._hasMoved ||
          this._questions.length === 0 ||
          this.previousResult() !== null
        ) {
          return null;
        }

        const start = toRestoredBankStart(savedState?.start, this._questions.length);
        const restoredResults = this._toRestoredResults(
          savedState?.results,
          round.size,
          start,
        );

        if (
          restoredResults === null ||
          (restoredResults.length === 0 && !hasSavedRoundStarted(savedState))
        ) {
          return null;
        }

        round.start = start;
        round.results = restoredResults;
        round.isOver = savedState.isOver === true || restoredResults.length >= round.size;
        round.result = null;
        round.restoredSummary =
          round.isOver && isTextList(savedState.summary)
            ? [...savedState.summary]
            : undefined;
        round.extras = isRecord(savedState.extras)
          ? copyOfBankResult(savedState.extras)
          : null;
        this._position = (start + restoredResults.length) % this._questions.length;
        this._hasMoved = true;

        return {
          results: this.getRoundResults(),
          extras: round.extras ? copyOfBankResult(round.extras) : null,
          isOver: round.isOver,
        };
      });
    }

    _toRestoredResults(savedResults, size, start) {
      const questionCount = this._questions.length;

      if (!Array.isArray(savedResults) || savedResults.length > size) {
        return null;
      }

      const restoredResults = savedResults.map((savedResult, offset) =>
        toRestoredBankResult(
          this._questions[(start + offset) % questionCount],
          savedResult,
        ),
      );

      return restoredResults.every(Boolean) ? restoredResults : null;
    }
  }

  const isGeniallyOrigin = origin => {
    try {
      const { protocol, hostname } = new URL(origin);

      return (
        protocol === 'https:' &&
        (hostname === 'genially.com' ||
          hostname.endsWith('.genially.com') ||
          hostname.endsWith('.genial.ly'))
      );
    } catch {
      return false;
    }
  };

  const findPropertyDescriptor = (target, propertyName) => {
    let prototype = target;

    while (prototype) {
      const descriptor = Object.getOwnPropertyDescriptor(prototype, propertyName);

      if (descriptor) {
        return descriptor;
      }

      prototype = Object.getPrototypeOf(prototype);
    }

    return null;
  };

  class Genially {
    constructor() {
      this.handlers = {};
      this._config = {};
      this._connectPromise = null;
      this.isThumbnail = false;
      this.appMode = null;
      this.offline = false;
      this.isStaticDisplayForced = false;
      this._tracking = { isTrackable: false };
      this.bank = new GeniallyBank(this);
      // Only trustworthy while this script is being evaluated; from any later callback it reads
      // as null.
      this._sdkScriptUrl = document.currentScript ? document.currentScript.src : null;
      this._recordingTake = null;
      this._recorderLoadPromise = null;
      this._recordingGeneration = 0;
      this._nextClipSeq = 0;
      this._hasDeclaredAudio = false;
      this._isAudioMuted = false;
      this._audioAutoCaptureEnabled = false;
      this._audioSeen = false;
      // Keyed by element, valued with whether the widget itself had it muted when it was first
      // seen, so unmuting the view restores that instead of blanket-unmuting.
      this._audioElements = new Map();
      this._audioGains = new Set();
      this._masterGains = new WeakMap();
      this._retryStyleElement = null;

      // Wrapped whole: this runs before the widget's own code, so anything thrown here leaves a
      // document that never gets to build itself.
      try {
        this._installAudioInterceptors();
      } catch {
        // A widget whose audio the view cannot reach is a worse widget, not a broken one.
      }

      // The entire cost a widget that is never recorded pays for any of the below.
      window.addEventListener('message', event => this._handleRecordingMessage(event));

      this._isLaserActive = false;
      window.addEventListener('message', event => this._handleLaserMessage(event));
      ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(type =>
        window.addEventListener(type, event => this._forwardLaserPointer(event), {
          capture: true,
          passive: true,
        }),
      );
    }

    _handleLaserMessage(event) {
      if (
        event.source !== window.parent ||
        !event.data ||
        event.data.type !== WIDGET_LASER_ACTIVE
      ) {
        return;
      }

      this._isLaserActive = event.data.data?.active === true;
      window.parent.postMessage({ type: WIDGET_LASER_RELAY_READY }, '*');
    }

    _forwardLaserPointer(event) {
      if (!this._isLaserActive) {
        return;
      }

      window.parent.postMessage(
        {
          type: WIDGET_LASER_POINTER,
          data: {
            type: event.type,
            x: event.clientX,
            y: event.clientY,
            button: event.button,
            buttons: event.buttons,
            pointerType: event.pointerType,
          },
        },
        '*',
      );
    }

    connect() {
      if (this._connectPromise) {
        return this._connectPromise;
      }

      this._connectPromise = new Promise(resolve => {
        const resolveWhenInit = event => {
          // A widget document is user code, so anything on the page can post a non-object
          // -- or nothing at all -- to this window. This listener cannot be retired after
          // the handshake either: it is also the permanent handler for the branches below.
          if (!event.data || typeof event.data !== 'object') {
            return;
          }

          if (event.data.type === 'init') {
            const initialConfig = event.data.data;
            this._tracking = initialConfig.tracking || { isTrackable: false };
            this.bank._load(
              initialConfig[BANK_QUESTIONS_CONFIG_KEY],
              initialConfig.state,
            );
            this.config = initialConfig;
            this.isThumbnail = initialConfig.isThumbnail;
            this.setAppMode(initialConfig.appMode);
            this.offline = initialConfig.offline || false;
            this.updateFonts(initialConfig);

            if (
              initialConfig.logrocketData &&
              event.source === window.parent &&
              isGeniallyOrigin(event.origin)
            ) {
              this.loadLogrocket(initialConfig.logrocketData, event.origin);
            }

            this._applyAudioMuteState(initialConfig.audioMuted === true);

            // Before the promise resolves, which is where the widget paints for the first time:
            // applying it afterwards would show the button for one frame and then take it away.
            this._applyRetryButtonVisibility(initialConfig.geniallyShowRetryButton);

            // Same pair that guards a recording take: a thumbnail is one of several live copies
            // of the widget and none of them is the one being listened to, and a frozen document
            // has had its timers taken away already.
            if (
              initialConfig.audioAutoCapture === true &&
              !this.isThumbnail &&
              !this.isStaticDisplayForced
            ) {
              this._enableAudioAutoCapture();
            }

            resolve(initialConfig);

            // The widget paints when connect() resolves, right after this.
            this._announcePainted();
          } else if (event.data.type === 'config') {
            this.updateFonts(event.data.data);

            this._applyRetryButtonVisibility(event.data.data?.geniallyShowRetryButton);

            this.config = event.data.data;
          } else if (event.data.type === 'iframeTrackingState') {
            this._tracking = { ...this._tracking, trackingState: event.data.data };
            this.fireEvent('trackingState', event.data.data);
            this.bank._notifyPreviousResult();
          } else if (event.data.type === WIDGET_AUDIO_MUTE_STATE) {
            this._applyAudioMuteState(event.data.data?.muted === true);
          } else if (event.data.type === 'palette') {
            const colors = event.data.data;
            const rootNode = document.querySelector('html');

            colors.primary &&
              rootNode.style.setProperty('--genially-primary', colors.primary);
            colors.secondary &&
              rootNode.style.setProperty('--genially-secondary', colors.secondary);
            colors.tertiary &&
              rootNode.style.setProperty('--genially-tertiary', colors.tertiary);
          }
        };

        window.addEventListener('message', resolveWhenInit);

        window.parent.postMessage({ type: 'ready' }, '*');
      });

      return this._connectPromise;
    }

    set config(newConfig) {
      this._config = newConfig;
      this.fireEvent('config', newConfig);

      const asksForStaticDisplay =
        newConfig.appMode === 'editor' || newConfig.staticDisplay === true;

      if (asksForStaticDisplay && !this.isStaticDisplayForced) {
        this.forceStaticDisplay();
        this.isStaticDisplayForced = true;
      }
    }

    get config() {
      return this._config;
    }

    get tracking() {
      return this._tracking;
    }

    setAppMode(mode) {
      if (mode !== 'editor' && mode !== 'view') {
        console.error(`Invalid appMode: ${mode}. Must be 'editor' or 'view'.`);
        return;
      }
      this.appMode = mode;
    }

    // This is an alias because often LLMs confuse 'trigger' and 'execute'
    trigger(action) {
      return this.runAction(action);
    }

    executeAction(action) {
      return this.runAction(action);
    }

    runAction(interactivityObject) {
      if (this.isStaticDisplayForced) {
        return;
      }

      if (!interactivityObject) {
        return;
      }

      if ('id' in interactivityObject) {
        window.parent.postMessage(
          {
            type: 'interactivity',
            data: interactivityObject.id,
          },
          '*',
        );
      } else {
        window.parent.postMessage(
          { type: 'interactivity', data: interactivityObject },
          '*',
        );
      }
    }

    playAudio(playAudioAction) {
      window.parent.postMessage({ type: 'playAudio', data: playAudioAction }, '*');
    }

    get isAudioMuted() {
      return this._isAudioMuted;
    }

    /**
     * Makes the view show its own mute control for this widget. Idempotent: the host keys the
     * requirement by script instance, so re-declaring is harmless, but a widget that declares on
     * every sound would post one message per sound for nothing.
     */
    declareAudio() {
      if (this._hasDeclaredAudio) {
        return;
      }

      this._hasDeclaredAudio = true;

      window.parent.postMessage(
        { type: WIDGET_AUDIO_PRESENCE, data: { hasAudio: true } },
        '*',
      );
    }

    /**
     * Hides or shows every tagged retry control. An explicit `false` always hides. A scoreable
     * widget also hides unless the host says `true`: its retry is opt-in, so an old host that
     * sends nothing leaves the button away. A non-scoreable widget keeps its button unless told
     * otherwise, exactly as before the flag existed.
     *
     * The stylesheet goes in on first use rather than at construction, so a widget that is never
     * told anything about retry pays nothing for it.
     */
    // 'ready' is the widget's first heartbeat, before it has any configuration. 'painted' tells the
    // host it has received init and painted with it: the page and its fonts loaded and two frames
    // drawn. A widget that loads more on its own later isn't covered: it is the best signal a
    // script outside the widget's code can give. Once per document.
    _announcePainted() {
      if (this._paintedAnnounced) {
        return;
      }
      this._paintedAnnounced = true;

      const loaded =
        document.readyState === 'complete'
          ? Promise.resolve()
          : new Promise(resolve =>
              window.addEventListener('load', resolve, { once: true }),
            );
      const fonts = document.fonts?.ready ?? Promise.resolve();
      const nextPaint = () =>
        new Promise(resolve =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );

      Promise.all([loaded, fonts])
        .then(nextPaint)
        .then(() => window.parent.postMessage({ type: 'painted' }, '*'));
    }

    _applyRetryButtonVisibility(showRetryButton) {
      this._injectRetryStyle();

      const rootNode = document.querySelector('html');

      if (!rootNode) {
        return;
      }

      const hiddenByDefault =
        this._tracking.isScoreable === true && showRetryButton !== true;

      if (showRetryButton === false || hiddenByDefault) {
        rootNode.setAttribute(RETRY_HIDDEN_ATTRIBUTE, '');
      } else {
        rootNode.removeAttribute(RETRY_HIDDEN_ATTRIBUTE);
      }
    }

    // Keyed on the element still being in the document rather than on a "done" flag: a widget
    // that rewrites its own head would otherwise lose the rule for the rest of its life, and
    // nothing would put it back.
    _injectRetryStyle() {
      if (this._retryStyleElement && this._retryStyleElement.isConnected) {
        return;
      }

      const style = document.createElement('style');
      style.textContent = `
            html[${RETRY_HIDDEN_ATTRIBUTE}] [${RETRY_CONTROL_ATTRIBUTE}] {
                display: none !important;
            }
        `;
      document.head.appendChild(style);

      this._retryStyleElement = style;
    }

    _applyAudioMuteState(muted) {
      if (this._isAudioMuted === muted) {
        return;
      }

      this._isAudioMuted = muted;
      this.fireEvent('audioMute', { muted });
      this._applyCapturedAudioMuteState();
    }

    _installAudioInterceptors() {
      const sdk = this;
      const nativePlay = HTMLMediaElement.prototype.play;

      HTMLMediaElement.prototype.play = function play(...args) {
        sdk._registerAudioElement(this);

        return nativePlay.apply(this, args);
      };

      const patchedPrototypes = new Set();

      // Only the live contexts: an OfflineAudioContext renders to a buffer nobody hears, and
      // putting a gain in its path would change what a widget gets back from it.
      [window.AudioContext, window.webkitAudioContext].forEach(ContextClass => {
        // Safari aliases the prefixed name to the same class; patching one prototype twice would
        // leave a second gain stacked on the first, each capturing the other as "native".
        if (!ContextClass || patchedPrototypes.has(ContextClass.prototype)) {
          return;
        }

        patchedPrototypes.add(ContextClass.prototype);
        this._patchAudioContextDestination(ContextClass);
      });
    }

    _patchAudioContextDestination(ContextClass) {
      // The Web Audio API declares `destination` on BaseAudioContext, so reading only this
      // class's own prototype finds nothing. The override is nevertheless installed as an own
      // property of the live class, which shadows the inherited getter for it alone and leaves
      // OfflineAudioContext still reaching the untouched original.
      const descriptor = findPropertyDescriptor(ContextClass.prototype, 'destination');

      if (!descriptor || !descriptor.get) {
        return;
      }

      const sdk = this;
      const nativeDestination = descriptor.get;

      Object.defineProperty(ContextClass.prototype, 'destination', {
        configurable: true,
        get() {
          const existing = sdk._masterGains.get(this);

          if (existing) {
            return existing;
          }

          const nativeOutput = nativeDestination.call(this);
          const masterGain = this.createGain();

          masterGain.connect(nativeOutput);
          sdk._masterGains.set(this, masterGain);
          sdk._registerAudioGain(masterGain);

          return masterGain;
        },
      });
    }

    _registerAudioGain(masterGain) {
      this._audioGains.add(masterGain);
      this._audioSeen = true;

      if (this._audioAutoCaptureEnabled) {
        this.declareAudio();
        masterGain.gain.value = this._isAudioMuted ? 0 : 1;
      }
    }

    _registerAudioElement(element) {
      if (!this._audioElements.has(element)) {
        this._audioElements.set(element, element.muted === true);
      }

      // An element the widget keeps muted -- a `<video muted autoplay>` backdrop, say -- is not
      // evidence that this widget makes any sound.
      const isMutedByTheWidget = this._audioElements.get(element);

      if (!isMutedByTheWidget) {
        this._audioSeen = true;
      }

      if (this._audioAutoCaptureEnabled) {
        if (!isMutedByTheWidget) {
          this.declareAudio();
        }

        this._applyAudioMuteStateToElement(element);
      }
    }

    _applyAudioMuteStateToElement(element) {
      element.muted = this._isAudioMuted || this._audioElements.get(element) === true;
    }

    /**
     * Called from the `init` branch. Everything the interceptors saw before this point was only
     * recorded; this is where it becomes visible to the host.
     */
    _enableAudioAutoCapture() {
      if (this._audioAutoCaptureEnabled) {
        return;
      }

      this._audioAutoCaptureEnabled = true;

      if (this._audioSeen) {
        this.declareAudio();
      }

      this._applyCapturedAudioMuteState();
    }

    _applyCapturedAudioMuteState() {
      if (!this._audioAutoCaptureEnabled) {
        return;
      }

      this._audioElements.forEach((_isMutedByTheWidget, element) => {
        this._applyAudioMuteStateToElement(element);
      });

      // No such care is needed here: the master gain is this file's own node and was born at 1,
      // so restoring it to 1 cannot overwrite a level the widget chose. The widget's own nodes
      // sit upstream of it and are never touched.
      this._audioGains.forEach(masterGain => {
        masterGain.gain.value = this._isAudioMuted ? 0 : 1;
      });
    }

    fireInteractivity(interactivityObject) {
      window.parent.postMessage(
        { type: 'interactivity', data: interactivityObject },
        '*',
      );
    }

    canTrack() {
      return (
        this._tracking.isTrackable && this._tracking.trackingState?.canAnswer !== false
      );
    }

    onTrackingState(callback) {
      if (!this._tracking.isTrackable) return;
      this.on('trackingState', callback);
      if (this._tracking.trackingState) {
        queueMicrotask(() => callback(this._tracking.trackingState));
      }
    }

    getPreviouslyAnsweredAction(previousAnswer, config) {
      if (
        !this._tracking.isTrackable ||
        this._tracking.trackingState?.canAnswer !== false ||
        this._tracking.trackingState?.answeredInThisSession
      ) {
        return null;
      }
      const isCorrect = previousAnswer?.isCorrect;
      const action = isCorrect === false ? config.onFailAction : config.onCompletedAction;
      return action && !['effect', 'wait'].includes(action.type) ? action : null;
    }

    on(event, callback) {
      if (!this.handlers[event]) {
        this.handlers[event] = [];
      }

      this.handlers[event].push(callback);
    }

    fireEvent(event, data) {
      if (this.handlers[event]) {
        this.handlers[event].forEach(callback => {
          callback(data);
        });
      }
    }

    async loadCustomFont(fontFamily) {
      const { name, url } = fontFamily;
      const customFont = new FontFace(name, `url('${url}')`);

      try {
        await customFont.load();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn(`Custom font could not be loaded`, err);

        return false;
      }

      document.fonts.add(customFont);

      return true;
    }

    loadGoogleFont(fontFamily) {
      if (this.offline) {
        const parsedFontFamily = `css/gf_${fontFamily.name.replace(/ /g, '')}.css`;

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = parsedFontFamily;
        link.onerror = () => this.loadGoogleFontOnline(fontFamily.name);
        document.head.appendChild(link);

        return;
      }

      this.loadGoogleFontOnline(fontFamily.name);
    }

    loadGoogleFontOnline(fontName) {
      const encodedFontName = fontName.replace(/\s+/g, '+');
      const fontParam = `family=${encodedFontName}`;

      const googleFontsLink = document.querySelector(
        'link[href*="fonts.googleapis.com/css2"]',
      );

      if (googleFontsLink) {
        const currentUrl = googleFontsLink.href;

        if (!currentUrl.includes(fontParam)) {
          const newUrl = `${currentUrl}&${fontParam}`;
          googleFontsLink.href = newUrl;
        }
      } else {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?${fontParam}`;
        document.head.appendChild(link);
      }
    }

    setFontStyle(cssProperty, fontName) {
      const fallbackFonts = ['Source Sans Pro', 'Schibsted Grotesk', 'sans-serif'];

      document.documentElement.style.setProperty(
        cssProperty,
        [`'${fontName}'`, ...fallbackFonts].join(', '),
      );
    }

    loadFont(fontFamily) {
      const fontName = fontFamily.name;

      const isFontLoaded =
        document.fonts &&
        Array.from(document.fonts).some(font => font.family === fontName);

      if (!isFontLoaded) {
        const isCustomFont = !!fontFamily.url;

        if (isCustomFont) {
          this.loadCustomFont(fontFamily);
        } else {
          this.loadGoogleFont(fontFamily);
        }
      }
    }

    updateFonts(config) {
      const configFonts = Object.entries(config).filter(
        ([, value]) => value && value.$type === 'font',
      );

      configFonts.forEach(([key, value]) => {
        this.loadFont(value);
        this.setFontStyle(`--font-family-${key}`, value.name);
      });
    }

    setState(state) {
      window.parent.postMessage({ type: 'setState', data: state }, '*');
    }

    getState() {
      return new Promise(resolve => {
        const requestId = `getStateRequest_${Date.now()}_${Math.random()}`;

        const getStateListener = event => {
          if (!event.data || typeof event.data !== 'object') {
            return;
          }

          if (event.data.type === 'stateResponse' && event.data.requestId === requestId) {
            window.removeEventListener('message', getStateListener);
            resolve(event.data.data);
          }
        };

        window.addEventListener('message', getStateListener);

        window.parent.postMessage({ type: 'getState', requestId }, '*');
      });
    }

    loadLogrocket(appId, parentDomain) {
      const script = document.createElement('script');
      script.src = `https://cdn.logrocket.io/LogRocket.min.js`;
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        // LogRocket posts its iframe handshake to this origin, and the parent is the view as
        // often as the editor: a fixed origin would drop it silently in one of the two.
        LogRocket.init(appId, { mergeIframes: true, parentDomain });
      };

      document.head.appendChild(script);
    }

    _handleRecordingMessage(event) {
      // Every other listener in this file answers anyone, which is tolerable for fonts and
      // colours and stops being so for a message that can start serialising the whole document.
      if (event.source !== window.parent) {
        return;
      }

      const message = event.data;

      if (!message || typeof message !== 'object') {
        return;
      }

      switch (message.type) {
        case RECORDING_ARM:
          this._armRecording(message.payload, event.origin);
          break;

        case RECORDING_PAUSE:
          this._endRecordingClip();
          break;

        case RECORDING_RESUME:
          this._startRecordingClip();
          break;

        case RECORDING_STOP:
          this._endRecordingClip();
          this._recordingTake = null;
          break;

        default:
          break;
      }
    }

    _armRecording(payload, origin) {
      // A thumbnail is one of several live copies of the same widget and none of them is what a
      // take is about. A document that has been frozen has had its timers and its frame loop
      // taken away, so there is nothing left in it worth recording.
      if (this._recordingTake || this.isThumbnail || this.isStaticDisplayForced) {
        return;
      }

      if (
        !payload ||
        typeof payload !== 'object' ||
        payload.protocolVersion !== RECORDING_PROTOCOL_VERSION ||
        !payload.fidelity ||
        typeof payload.fidelity !== 'object' ||
        // Clips go to the origin the arm arrived from, never to the one it names. The field is
        // kept as a cross-check, so an arm relayed from somewhere the host did not mean is
        // refused, but a payload able to redirect the output would make checking the sender
        // pointless.
        payload.targetOrigin !== origin
      ) {
        return;
      }

      this._recordingTake = {
        targetOrigin: origin,
        // Rebuilt field by field rather than carried over, so the only recorder options the host
        // can reach are the three this protocol carries. Handing the object across whole would
        // let it set one that turns `emit` into dead code with no error raised anywhere.
        fidelity: {
          inlineImages: payload.fidelity.inlineImages === true,
          collectFonts: payload.fidelity.collectFonts === true,
          recordCanvas: payload.fidelity.recordCanvas === true,
        },
        stopRecorder: null,
      };

      this._startRecordingClip();
    }

    _startRecordingClip() {
      const take = this._recordingTake;

      if (!take || typeof take.stopRecorder === 'function') {
        return;
      }

      // The bundle can still be in flight when the take is paused, stopped or resumed again, and
      // every start waits on the same shared load: without this, each of them would wake up and
      // start a recorder of its own.
      const generation = ++this._recordingGeneration;

      this._loadRecorder()
        .then(record => {
          if (this._recordingGeneration !== generation) {
            return;
          }

          const clipSeq = this._nextClipSeq++;

          take.stopRecorder = record({
            // Guarded by the same counter as the start: the recorder wraps its whole body in a
            // try/catch that warns and returns nothing, so a throw after its observers are
            // attached leaves a recorder that cannot be stopped. Without this, that one would
            // keep pouring events tagged with a clip that has already been closed into the next.
            emit: recordedEvent => {
              if (this._recordingGeneration !== generation) {
                return;
              }

              this._postClipEvents(take, clipSeq, recordedEvent);
            },
            ...take.fidelity,
          });
        })
        .catch(() => {
          console.warn('Recorder bundle could not be loaded, nothing will be recorded');
        });
    }

    _endRecordingClip() {
      const take = this._recordingTake;

      if (!take) {
        return;
      }

      this._recordingGeneration++;

      // The recorder returns nothing when it declines to start.
      if (typeof take.stopRecorder === 'function') {
        take.stopRecorder();
      }

      take.stopRecorder = null;
    }

    _loadRecorder() {
      // Memoised even once it has failed: one attempt per document, so a take that keeps arming
      // cannot queue up requests for a bundle that is not there.
      if (this._recorderLoadPromise) {
        return this._recorderLoadPromise;
      }

      this._recorderLoadPromise = new Promise((resolve, reject) => {
        if (!this._sdkScriptUrl) {
          reject(new Error('Cannot resolve the recorder bundle: unknown script URL'));
          return;
        }

        const script = document.createElement('script');
        script.src = new URL(RECORDER_BUNDLE_PATH, this._sdkScriptUrl).href;
        script.crossOrigin = 'anonymous';
        script.onload = () => {
          const recorder = window.rrwebRecord;

          if (recorder && typeof recorder.record === 'function') {
            resolve(recorder.record);
          } else {
            reject(new Error('The recorder bundle exposed no record function'));
          }
        };
        script.onerror = () => reject(new Error('The recorder bundle failed to load'));

        document.head.appendChild(script);
      });

      return this._recorderLoadPromise;
    }

    _postClipEvents(take, clipSeq, recordedEvent) {
      try {
        window.parent.postMessage(
          {
            type: RECORDING_CLIP_EVENTS,
            payload: {
              protocolVersion: RECORDING_PROTOCOL_VERSION,
              clipSeq,
              atAbsoluteMs: Date.now(),
              events: [recordedEvent],
            },
          },
          take.targetOrigin,
        );
      } catch {
        // This runs inside the recorder's own emit call, so anything thrown here unwinds through
        // third-party code and can leave the widget's document broken for the rest of its life.
      }
    }

    forceStaticDisplay() {
      this._disableAnimationsAndInteractions();
      this._killTimersAfterDomSettles();
    }

    _disableAnimationsAndInteractions() {
      const style = document.createElement('style');
      style.textContent = `
            *, *::before, *::after {
                animation-duration: 0s !important;
                animation-delay: 0s !important;
                animation-fill-mode: forwards !important;
                transition: none !important;
                transition-duration: 0s !important;
            }
            body {
                pointer-events: none !important;
                user-select: none !important;
            }
        `;
      document.head.appendChild(style);
    }

    _killTimersAfterDomSettles() {
      const DOM_QUIET_PERIOD_MS = 500;
      const MAX_FREEZE_DEADLINE_MS = 1500;

      // Capture the real timer functions before we replace them with no-ops
      const originalSetInterval = window.setInterval.bind(window);
      const originalClearInterval = window.clearInterval.bind(window);
      const originalSetTimeout = window.setTimeout.bind(window);
      const originalClearTimeout = window.clearTimeout.bind(window);

      let quietPeriodTimer = null;
      let activityStopped = false;

      const clearAllTimersAndBlockNew = () => {
        // Clear all existing timers by iterating
        // up to the highest timer ID and clearing them
        const highestId = originalSetInterval(() => {}, 10);
        for (let i = 0; i <= highestId; i++) {
          originalClearInterval(i);
          originalClearTimeout(i);
        }
        // Replace scheduling APIs with no-ops so the widget can't start new timers
        window.setInterval = () => 0;
        window.setTimeout = () => 0;
        window.requestAnimationFrame = () => 0;
      };

      const stopAllWidgetActivity = () => {
        if (activityStopped) {
          return;
        }
        activityStopped = true;
        domChangeObserver.disconnect();
        if (quietPeriodTimer !== null) {
          originalClearTimeout(quietPeriodTimer);
        }
        clearAllTimersAndBlockNew();
        window.parent.postMessage({ type: 'staticDisplayFrozen' }, '*');
      };

      // Every DOM mutation resets the countdown back to zero.
      // Only after DOM_QUIET_PERIOD_MS of silence passes we run stopAllWidgetActivity.
      const restartQuietPeriodCountdown = () => {
        if (quietPeriodTimer !== null) {
          originalClearTimeout(quietPeriodTimer);
        }
        quietPeriodTimer = originalSetTimeout(stopAllWidgetActivity, DOM_QUIET_PERIOD_MS);
      };

      const domChangeObserver = new MutationObserver(restartQuietPeriodCountdown);

      domChangeObserver.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true,
      });

      restartQuietPeriodCountdown();

      originalSetTimeout(stopAllWidgetActivity, MAX_FREEZE_DEADLINE_MS);
    }
  }

  window.genially = new Genially();
})();
