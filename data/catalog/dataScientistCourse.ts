import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { dataScientistFoundationModules } from './dataScientistFoundationModules';

export const dataScientistCourse: Course = {
    id: 'data-scientist',
    title: 'Data Scientist',
    subtitle:
      'Complete Data Science roadmap: Python, NumPy & Pandas, Exploratory Analysis, SQL Analytics, Statistics, ML & PyTorch.',
    description:
      'Go from raw messy datasets to validated predictive models and interactive visual insights. This complete four-module Data Scientist roadmap covers Python programming, NumPy/Pandas data wrangling, analytical SQL, statistical regression and gradient descent, decision trees, scikit-learn workflows, and PyTorch deep learning.',
    category: 'AI & Machine Learning',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 51400,
    durationMinutes: 2590,
    updatedAt: '2026-10-14',
    coverGradient: 'from-emerald-950 via-slate-900 to-teal-900',
    coverAccent: '#34D399',
    coverMotif: 'vector-embedding',
    instructor: {
      name: 'Dr. Priya Nair',
      role: 'Lead Data Scientist',
      company: 'Databricks Guild',
      bio: 'Built experimentation platforms, churn prediction pipelines, and statistical forecasting engines at enterprise scale.',
      initials: 'PN',
      coursesCount: 3,
      studentsCount: 62100,
    },
    modules: [
      ...dataScientistFoundationModules,
      {
        id: 'ds-mod-3',
        title: 'Module 3: Statistics, Regression & Optimization',
        description:
          'Understand statistical variation, R-squared, residual diagnostics, and gradient descent optimization.',
        lessons: [
          {
            id: 'ds-linear-regression',
            title: 'Linear Regression, Variance & R-Squared',
            durationSec: 1620,
            videoUrl: VIDEOS.LINEAR_REG,
            summary:
              'Intuitive visual breakdown of least-squares fitting, residual error variance, R-squared, and statistical p-values.',
            objectives: [
              'Interpret R-squared as the fraction of variance explained relative to the mean baseline.',
              'Diagnose non-linearity, heteroscedasticity, and outliers via residual plots.',
              'Distinguish statistical significance (p-value) from practical effect size.',
            ],
            keyTakeaways: [
              'Least squares minimizes the sum of squared vertical residuals between points and the line.',
              'R-squared always rises when adding predictors—use Adjusted R-squared or CV RMSE instead.',
              'Inspect residual plots to spot curved relationships where linear models systematically underfit.',
              'Correlation does not imply causation without randomized or controlled identification.',
            ],
            conceptNotes: [
              {
                heading: 'Cross-Validated RMSE Check',
                body: 'Evaluate regression generalization with k-fold RMSE rather than training R-squared alone.',
                codeSnippet: `from sklearn.model_selection import cross_val_score
scores = cross_val_score(pipe, X, y, cv=5, scoring='neg_root_mean_squared_error')
print('CV RMSE:', -scores.mean())`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare predicting the simple sample mean vs fitting a sloped regression line.',
                'Compute vertical residuals and sum of squared residuals across candidate lines.',
                'Interpret R-squared as proportional reduction in prediction error variance.',
                'Calculate F-statistics and p-values to test whether relationships exceed random chance.',
                'Guard against spurious R-squared inflation by checking Adjusted R-squared.',
                'Inspect residual scatter plots for curved bias and non-constant variance.',
                'Extend simple linear regression cleanly to multiple features and interaction terms.',
                'Regularize correlated predictors with Ridge (L2) and Lasso (L1) penalties.',
              ],
              1620
            ),
          },
          {
            id: 'ds-gradient-descent',
            title: 'Gradient Descent Optimization & Step-Size Tuning',
            durationSec: 1440,
            videoUrl: VIDEOS.GRAD_DESC,
            summary:
              'Step-by-step walkthrough of loss surfaces, partial derivatives, learning-rate schedules, and stochastic mini-batch updates.',
            objectives: [
              'Derive how gradients point uphill so subtracting `lr * grad` descends toward minimum loss.',
              'Diagnose learning rates that are too large (divergence) vs too small (stalled training).',
              'Understand why feature scaling accelerates gradient descent convergence.',
            ],
            keyTakeaways: [
              'Unscaled features create elongated loss valleys that cause gradient descent to zig-zag slowly.',
              'Excessive learning rates overshoot the minimum and explode loss values.',
              'Mini-batch SGD adds helpful noise while utilizing parallel GPU/CPU vectorization.',
              'Momentum and Adam adapt step sizes smoothly across steep and flat directions.',
            ],
            conceptNotes: [
              {
                heading: 'Gradient Descent Parameter Update',
                body: 'Update weights iteratively in the opposite direction of the partial derivative of loss.',
                codeSnippet: `for epoch in range(200):
    preds = w * x + b
    err = preds - y
    dw = (2 / len(x)) * np.dot(err, x)
    db = (2 / len(x)) * np.sum(err)
    w -= lr * dw
    b -= lr * db`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Plot sum-of-squared-residuals loss curves across candidate intercept and slope weights.',
                'Compute derivatives to measure slope steepness at the current parameter point.',
                'Take adaptive steps proportional to gradient steepness rather than fixed increments.',
                'See why scaling features into comparable ranges dramatically speeds convergence.',
                'Trace divergence when the learning rate is set too high for the curvature.',
                'Scale optimization up to many parameters using partial-derivative gradients.',
                'Compare full-batch gradient descent with fast mini-batch stochastic gradient descent.',
                'Understand stopping criteria when gradient norms flatten near zero.',
              ],
              1440
            ),
          },
        ],
      },
      {
        id: 'ds-mod-4',
        title: 'Module 4: Machine Learning & Deep Neural Networks',
        description:
          'Train tree ensembles, evaluate imbalanced classifiers, and build neural networks in PyTorch.',
        lessons: [
          {
            id: 'ds-decision-trees',
            title: 'Decision Trees, Gini Impurity & Classification',
            durationSec: 1080,
            videoUrl: VIDEOS.DECISION_TREE,
            summary:
              'Clear conceptual guide to decision-tree splits, Gini impurity, entropy, overfitting via unconstrained depth, and Random Forest bagging.',
            objectives: [
              'Calculate weighted Gini impurity to choose optimal feature split thresholds.',
              'Prevent decision-tree overfitting using `max_depth`, `min_samples_leaf`, and pruning.',
              'Understand how Random Forests and Gradient Boosting reduce variance and bias.',
            ],
            keyTakeaways: [
              'Unconstrained trees memorize training noise—always constrain depth or leaf sizes.',
              'Random Forests average decorrelated bagged trees on random feature subsets to slash variance.',
              'Gradient Boosted Trees (XGBoost/LightGBM) fit residual errors sequentially for top tabular accuracy.',
              'Tree splits are invariant to monotonic feature scaling (no StandardScaler required).',
            ],
            conceptNotes: [
              {
                heading: 'Regularized Random Forest Classifier',
                body: 'Constrain depth and inspect out-of-bag or cross-validated PR-AUC on imbalanced targets.',
                codeSnippet: `from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=200, max_depth=8, min_samples_leaf=5, random_state=42)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Construct a classification tree root-to-leaf from mixed numeric and boolean features.',
                'Measure node purity quantitatively using Gini impurity and Shannon entropy.',
                'Select candidate numeric split thresholds by sorting values and scanning midpoints.',
                'Observe how unlimited depth causes severe overfitting on noisy edge samples.',
                'Prune and regularize trees via max_depth and min_samples_leaf constraints.',
                'Combine hundreds of bootstrapped trees into a low-variance Random Forest.',
                'Compare Random Forest bagging against sequential Gradient Boosted Trees.',
                'Interpret feature importances carefully alongside permutation validation scores.',
              ],
              1080
            ),
          },
          {
            id: 'ds-ml-complete',
            title: 'End-to-End Supervised & Unsupervised Machine Learning',
            durationSec: 18000,
            videoUrl: VIDEOS.ML_BEG_FULL,
            summary:
              'Comprehensive 5+ hour Machine Learning course spanning classification, regression, SVM, k-means clustering, PCA, precision/recall, and scikit-learn projects.',
            objectives: [
              'Select precision, recall, F1, PR-AUC, or ROC-AUC based on real business error costs.',
              'Apply unsupervised k-means clustering and PCA dimensionality reduction safely.',
              'Run clean train/validation/test workflows without peeking at test labels during tuning.',
            ],
            keyTakeaways: [
              'Accuracy misleads on imbalanced datasets—a 99% accuracy model can miss 100% of fraud cases.',
              'Keep a strictly untouched holdout test set for your final unbiased error estimate.',
              'Standardize features before PCA or distance-based clustering (k-means, k-NN).',
              'Calibrate predicted probabilities when downstream decisions rely on expected-value thresholds.',
            ],
            conceptNotes: [
              {
                heading: 'Threshold & Precision-Recall Evaluation',
                body: 'Evaluate confusion matrix tradeoffs directly rather than relying on default 0.50 cutoffs.',
                codeSnippet: `from sklearn.metrics import classification_report, average_precision_score
probs = pipe.predict_proba(X_val)[:, 1]
print('PR-AUC:', average_precision_score(y_val, probs))
print(classification_report(y_val, probs >= 0.35))`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Distinguish supervised regression/classification from unsupervised clustering tasks.',
                'Prepare clean feature matrices and stratified train/validation/test partitions.',
                'Build logistic regression classifiers and calibrate probability decision thresholds.',
                'Evaluate false positives and false negatives with confusion matrices and PR-AUC.',
                'Explore Support Vector Machines, margin maximization, and RBF kernel tricks.',
                'Discover hidden customer segments with k-means clustering and elbow diagnostics.',
                'Compress correlated high-dimensional features cleanly using PCA.',
                'Ship an end-to-end scikit-learn modeling pipeline with reproducible evaluation.',
              ],
              18000
            ),
          },
          {
            id: 'ds-pytorch-intro',
            title: 'Neural Networks & Modeling with PyTorch',
            durationSec: 14400,
            videoUrl: VIDEOS.PYTORCH_FULL,
            summary:
              'Complete PyTorch deep learning course covering tensor math, automatic differentiation, DataLoaders, neural network training loops, and GPU acceleration.',
            objectives: [
              'Manipulate PyTorch tensors, broadcasting shapes, and device placement (`cpu`/`cuda`).',
              'Write clean PyTorch training loops: zero_grad, forward, loss, backward, and optimizer step.',
              'Detect overfitting early by monitoring validation loss alongside training loss.',
            ],
            keyTakeaways: [
              'Always call `optimizer.zero_grad()` each batch so gradients do not accumulate unexpectedly.',
              'Switch between `model.train()` and `model.eval()` + `torch.no_grad()` during validation.',
              'Verify tensor shapes explicitly on every layer transition to prevent silent broadcasting bugs.',
              'Use `CrossEntropyLoss` directly on raw unnormalized logits without an extra Softmax layer.',
            ],
            conceptNotes: [
              {
                heading: 'Canonical PyTorch Training Step',
                body: 'Every PyTorch training iteration follows zero_grad -> forward -> loss -> backward -> step.',
                codeSnippet: `model.train()
for xb, yb in train_loader:
    optimizer.zero_grad()
    logits = model(xb)
    loss = criterion(logits, yb)
    loss.backward()
    optimizer.step()`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Create and reshape PyTorch tensors and move workloads cleanly onto GPU devices.',
                'Trace automatic differentiation (autograd) graphs with requires_grad=True.',
                'Build linear and multi-layer neural modules using torch.nn.Module.',
                'Stream mini-batches efficiently with Dataset and DataLoader iterators.',
                'Execute the standard training loop with zero_grad, backward, and Adam steps.',
                'Evaluate generalization cleanly inside model.eval() and torch.no_grad() blocks.',
                'Regularize deep networks with Dropout, BatchNorm, weight decay, and early stopping.',
                'Save and reload trained PyTorch state_dict checkpoints reliably.',
              ],
              14400
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-data-scientist',
        title: 'Data Scientist Mastery Quiz',
        description:
          'Validate your command of Pandas, SQL analytics, regression, gradient descent, trees, and PyTorch.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ds-1',
            type: 'multiple-choice',
            prompt:
              'Why is it critical to split train and test sets BEFORE computing imputation medians or StandardScaler statistics?',
            options: [
              { id: 'a', text: 'Computing scalers on the full dataset leaks test-set distribution info into training (data leakage)' },
              { id: 'b', text: 'Pandas refuses to load CSV files unless split first' },
              { id: 'c', text: 'StandardScaler deletes validation rows automatically' },
              { id: 'd', text: 'Splitting afterward reduces float precision' },
            ],
            correctOptionId: 'a',
            explanation:
              'Preprocessors must fit strictly on training folds so validation scores reflect true unseen generalization.',
          },
          {
            id: 'q-ds-2',
            type: 'multi-select',
            prompt: 'Which statements about model evaluation and data modeling are true? (Select all that apply)',
            options: [
              { id: 'a', text: 'Accuracy alone is misleading on 99:1 imbalanced fraud datasets' },
              { id: 'b', text: 'Decision trees do not require feature scaling because splits test monotonic thresholds' },
              { id: 'c', text: 'Unscaled features slow gradient descent convergence by creating narrow loss valleys' },
              { id: 'd', text: 'Training R-squared automatically decreases if you add irrelevant noise features' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Imbalanced data needs PR-AUC/F1, trees are scale-invariant, and scaling speeds GD; training R-squared never decreases when adding features.',
          },
          {
            id: 'q-ds-3',
            type: 'drag-to-order',
            prompt: 'Order the five canonical PyTorch mini-batch training operations:',
            items: [
              { id: 'ds-4', text: 'loss.backward() to accumulate parameter gradients' },
              { id: 'ds-2', text: 'Forward pass logits = model(xb)' },
              { id: 'ds-5', text: 'optimizer.step() to update weights' },
              { id: 'ds-1', text: 'optimizer.zero_grad() to clear stale gradients' },
              { id: 'ds-3', text: 'Compute loss = criterion(logits, yb)' },
            ],
            correctOrder: ['ds-1', 'ds-2', 'ds-3', 'ds-4', 'ds-5'],
            explanation:
              'Clear old gradients, compute forward predictions and loss, backpropagate gradients, then step weights.',
          },
          {
            id: 'q-ds-4',
            type: 'multiple-choice',
            prompt: 'How do you prevent double-counting revenue when joining `orders` (1) to `order_items` (many) in SQL?',
            options: [
              { id: 'a', text: 'Pre-aggregate `order_items` per `order_id` in a CTE before joining to `orders`' },
              { id: 'b', text: 'Replace `LEFT JOIN` with `CROSS JOIN`' },
              { id: 'c', text: 'Remove the `GROUP BY` clause' },
              { id: 'd', text: 'Switch `NUMERIC` columns to `TEXT`' },
            ],
            correctOptionId: 'a',
            explanation:
              'Pre-aggregating child tables to 1-to-1 grain preserves exact parent row totals after joining.',
          },
          {
            id: 'q-ds-5',
            type: 'multiple-choice',
            prompt: 'What happens if the gradient descent learning rate is set far too high?',
            options: [
              { id: 'a', text: 'Parameter updates overshoot the minimum and loss oscillates or diverges to NaN' },
              { id: 'b', text: 'The model converts automatically into a Random Forest' },
              { id: 'c', text: 'Training stops with zero loss on the very first step' },
              { id: 'd', text: 'The test set grows larger than the training set' },
            ],
            correctOptionId: 'a',
            explanation:
              'Oversized steps jump past the valley floor to steeper opposite slopes, causing loss explosion.',
          },
        ],
      },
    ],
};
