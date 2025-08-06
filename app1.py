import pandas as pd
data = pd.read_csv()

x = data['q']
y = data['a']

from sklearn.feature_extraction.text import CountVectorizer
vc = CountVectorizer()
xv = vc.fit_transform(x)

# from sklearn.model_selection import train_test_split
# xtr,xte,ytr,yte = train_test_split(xv,y,train_size=0.8,random_state=5)

from sklearn.naive_bayes import MultinomialNB
mnb = MultinomialNB()
mnb.fit(x,y)


# ypred = mnb.predict(xtr)

# from sklearn.metrics import accuracy_score
# print(accuracy_score(ypred,yte))


